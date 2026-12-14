import * as cheerio from "cheerio";

export const WEATHER_REVALIDATE_SECONDS = 1800; // 30 minutes
export const WEATHER_REFRESH_MS = WEATHER_REVALIDATE_SECONDS * 1000;

export const DROMCOLLOGHER_FORECAST_URL =
  "https://forecast7.com/en/52d34n8d91/dromcolliher/";

export const OPEN_METEO_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=52.34&longitude=-8.91&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FDublin&forecast_days=6";

export type WeatherConditionKind =
  | "thunderstorm"
  | "snow"
  | "rain"
  | "drizzle"
  | "fog"
  | "partly-cloudy"
  | "cloudy"
  | "clear";

export type ForecastDay = {
  date: string;
  dayName: string;
  conditionKind: WeatherConditionKind;
  condition: string;
  tempMax: number;
  tempMin: number;
};

export type WeatherPayload = {
  location: string;
  source: "forecast7" | "open-meteo";
  fetchedAt: string;
  currentTemp: number;
  feelsLike: number | null;
  humidity: number | null;
  windSpeedKmh: number | null;
  conditionKind: WeatherConditionKind;
  currentCondition: string;
  isDay: boolean;
  todayHigh: number;
  todayLow: number;
  /** Next-day summary (identical to forecast[0]) used by the compact pill. */
  tomorrow: ForecastDay | null;
  forecast: ForecastDay[];
};

export type OpenMeteoResponse = {
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    wind_speed_10m?: number;
    weather_code?: number;
    is_day?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
  };
};

function formatConditionLabel(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return "Cloudy";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Maps a weather summary string (e.g. from forecast7.com) to a canonical icon kind,
 * prioritizing precipitation/storm conditions consistently.
 */
export function conditionKindFromText(
  summary: string,
  iconClasses = "",
): WeatherConditionKind {
  const text = `${summary} ${iconClasses}`.toLowerCase();
  if (text.includes("thunder") || text.includes("storm")) return "thunderstorm";
  if (text.includes("snow") || text.includes("sleet") || text.includes("blizzard")) return "snow";
  if (text.includes("rain") || text.includes("shower")) return "rain";
  if (text.includes("drizzle")) return "drizzle";
  if (text.includes("fog") || text.includes("mist") || text.includes("haze")) return "fog";
  if (text.includes("partly") || text.includes("few clouds") || text.includes("scattered clouds")) {
    return "partly-cloudy";
  }
  if (text.includes("cloud") || text.includes("overcast")) return "cloudy";
  if (text.includes("clear") || text.includes("sun")) return "clear";
  return "cloudy";
}

function parseTemperature(text: string): number | null {
  const match = text.match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const num = Number.parseFloat(match[0]);
  return Number.isFinite(num) ? Math.round(num) : null;
}

/**
 * Parses forecast7.com's Dromcollogher page HTML into the shared WeatherPayload.
 * Today is .daily .day[0] and tomorrow is .daily .day[1] (mapped to forecast[0]).
 */
export function parseForecast7Html(html: string): WeatherPayload {
  const $ = cheerio.load(html);

  const currentTemp = parseTemperature($(".current-conditions .temp").first().text());
  if (currentTemp === null) {
    throw new Error("Missing current temperature in forecast7.com HTML");
  }

  const rawCurrentSummary = $(".current-conditions .summary").first().text();
  const currentIconClasses =
    $(".current-icon .w-icon").first().attr("class") ?? "";
  const currentIconId = $(".current-icon .w-icon").first().attr("id") ?? "";
  const currentCondition = formatConditionLabel(rawCurrentSummary);
  const conditionKind = conditionKindFromText(
    rawCurrentSummary,
    `${currentIconClasses} ${currentIconId}`,
  );
  const isDay = !currentIconId.toLowerCase().includes("night");

  let humidity: number | null = null;
  let windSpeedKmh: number | null = null;
  $(".current-more-info li").each((_, el) => {
    const text = $(el).text().toLowerCase();
    if (text.includes("humidity")) {
      const m = text.match(/(\d+)/);
      if (m) humidity = Number.parseInt(m[1], 10);
    } else if (text.includes("wind")) {
      const m = text.match(/(\d+(?:\.\d+)?)\s*m\/s/);
      if (m) windSpeedKmh = Math.round(Number.parseFloat(m[1]) * 3.6);
    }
  });

  const days = $(".daily .day");
  const todayEl = days.eq(0);
  const todayHigh =
    parseTemperature(todayEl.find(".hiTemp").first().text()) ?? currentTemp;
  const todayLow =
    parseTemperature(todayEl.find(".loTemp").first().text()) ?? currentTemp;

  const forecast: ForecastDay[] = [];
  days.slice(1, 6).each((idx, el) => {
    const dayEl = $(el);
    const dayName = dayEl.find(".time").first().text().trim() || `Day ${idx + 1}`;
    const rawSummary = dayEl.find(".summary").first().text();
    const iconClasses = dayEl.find(".w-icon").first().attr("class") ?? "";
    const iconId = dayEl.find(".w-icon").first().attr("id") ?? "";
    const tempMax =
      parseTemperature(dayEl.find(".hiTemp").first().text()) ?? currentTemp;
    const tempMin =
      parseTemperature(dayEl.find(".loTemp").first().text()) ?? tempMax;

    forecast.push({
      date: `forecast7-${idx + 1}-${dayName.toLowerCase()}`,
      dayName,
      conditionKind: conditionKindFromText(
        rawSummary,
        `${iconClasses} ${iconId}`,
      ),
      condition: formatConditionLabel(rawSummary),
      tempMax,
      tempMin,
    });
  });

  return {
    location: "Dromcollogher",
    source: "forecast7",
    fetchedAt: new Date().toISOString(),
    currentTemp,
    feelsLike: null,
    humidity,
    windSpeedKmh,
    conditionKind,
    currentCondition,
    isDay,
    todayHigh,
    todayLow,
    tomorrow: forecast[0] ?? null,
    forecast,
  };
}

export function describeWeatherCode(code: number): string {
  if (code === 0) return "Clear";
  if (code === 1) return "Mainly clear";
  if (code === 2) return "Partly cloudy";
  if (code === 3) return "Overcast clouds";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 57) return "Light drizzle";
  if (code >= 61 && code <= 67) return "Light rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code === 85 || code === 86) return "Snow showers";
  if (code >= 95) return "Thunderstorm";
  return "Overcast clouds";
}

function formatDayName(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IE", { weekday: "long" }).format(parsed);
}

/**
 * Fallback normalizer for Open-Meteo if forecast7.com is unavailable.
 */
export function normalizeOpenMeteo(data: OpenMeteoResponse): WeatherPayload {
  const rawCurrentTemp = data.current?.temperature_2m;
  if (typeof rawCurrentTemp !== "number") {
    throw new Error("Missing current temperature in Open-Meteo response");
  }

  const currentTemp = Math.round(rawCurrentTemp);
  const currentCode = data.current?.weather_code ?? 3;
  const currentCondition = describeWeatherCode(currentCode);
  const isDay = (data.current?.is_day ?? 1) === 1;
  const rawFeelsLike = data.current?.apparent_temperature;
  const rawHumidity = data.current?.relative_humidity_2m;
  const rawWind = data.current?.wind_speed_10m;

  const times = data.daily?.time ?? [];
  const codes = data.daily?.weather_code ?? [];
  const maxes = data.daily?.temperature_2m_max ?? [];
  const mins = data.daily?.temperature_2m_min ?? [];

  const todayHigh = Math.round(
    typeof maxes[0] === "number" ? maxes[0] : rawCurrentTemp,
  );
  const todayLow = Math.round(
    typeof mins[0] === "number" ? mins[0] : rawCurrentTemp,
  );

  const forecast: ForecastDay[] = times.slice(1).map((date, idx) => {
    const sourceIdx = idx + 1;
    const weatherCode = codes[sourceIdx] ?? currentCode;
    const condition = describeWeatherCode(weatherCode);
    const rawMax = maxes[sourceIdx];
    const rawMin = mins[sourceIdx];

    return {
      date,
      dayName: formatDayName(date),
      conditionKind: conditionKindFromText(condition),
      condition,
      tempMax: Math.round(typeof rawMax === "number" ? rawMax : rawCurrentTemp),
      tempMin: Math.round(typeof rawMin === "number" ? rawMin : rawCurrentTemp),
    };
  });

  return {
    location: "Dromcollogher",
    source: "open-meteo",
    fetchedAt: new Date().toISOString(),
    currentTemp,
    feelsLike: Math.round(
      typeof rawFeelsLike === "number" ? rawFeelsLike : rawCurrentTemp,
    ),
    humidity: typeof rawHumidity === "number" ? Math.round(rawHumidity) : null,
    windSpeedKmh: typeof rawWind === "number" ? Math.round(rawWind) : null,
    conditionKind: conditionKindFromText(currentCondition),
    currentCondition,
    isDay,
    todayHigh,
    todayLow,
    tomorrow: forecast[0] ?? null,
    forecast,
  };
}
