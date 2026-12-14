"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Moon,
  Sun,
  Wind,
  X,
} from "lucide-react";
import {
  DROMCOLLOGHER_FORECAST_URL,
  WEATHER_REFRESH_MS,
  type WeatherConditionKind,
  type WeatherPayload,
} from "@/lib/weather";

type WeatherWidgetProps = {
  className?: string;
  /** @deprecated Kept for backwards compatibility with callers. */
  scale?: number;
};

function WeatherIcon({
  kind,
  isDay = true,
  className,
}: {
  kind: WeatherConditionKind;
  isDay?: boolean;
  className: string;
}) {
  switch (kind) {
    case "clear":
      return isDay ? (
        <Sun className={`${className} text-amber-300`} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon className={`${className} text-slate-200`} strokeWidth={2} aria-hidden="true" />
      );
    case "partly-cloudy":
      return isDay ? (
        <CloudSun className={`${className} text-amber-200`} strokeWidth={2} aria-hidden="true" />
      ) : (
        <CloudMoon className={`${className} text-slate-200`} strokeWidth={2} aria-hidden="true" />
      );
    case "fog":
      return <CloudFog className={`${className} text-slate-300`} strokeWidth={2} aria-hidden="true" />;
    case "drizzle":
      return <CloudDrizzle className={`${className} text-sky-300`} strokeWidth={2} aria-hidden="true" />;
    case "rain":
      return <CloudRain className={`${className} text-sky-300`} strokeWidth={2} aria-hidden="true" />;
    case "snow":
      return <CloudSnow className={`${className} text-sky-100`} strokeWidth={2} aria-hidden="true" />;
    case "thunderstorm":
      return <CloudLightning className={`${className} text-amber-300`} strokeWidth={2} aria-hidden="true" />;
    case "cloudy":
    default:
      return <Cloud className={`${className} text-slate-200`} strokeWidth={2} aria-hidden="true" />;
  }
}

/**
 * Renders a compact weather pill card and a full Dromcollogher weather modal
 * backed by the same /api/weather payload, refreshing every 30 minutes.
 */
export function WeatherWidget({ className }: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherPayload | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const lastFetchedAtRef = useRef<number>(0);

  const loadWeather = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch("/api/weather", { signal });
      if (!res.ok) throw new Error(`Weather request failed: ${res.status}`);
      const data = (await res.json()) as WeatherPayload;
      setWeather(data);
      setFailed(false);
      lastFetchedAtRef.current = Date.now();
    } catch (err) {
      if (signal?.aborted) return;
      console.error(err);
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadWeather(controller.signal);

    const intervalId = window.setInterval(() => {
      loadWeather();
    }, WEATHER_REFRESH_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastFetchedAtRef.current >= WEATHER_REFRESH_MS) {
        loadWeather();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [loadWeather]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open Dromcollogher Weather forecast"
        className={`group flex w-full max-w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3 text-left text-white shadow-xl shadow-slate-950/40 backdrop-blur-md transition-colors hover:border-white/25 hover:bg-slate-900/95 sm:gap-6 sm:px-5 ${className ?? ""}`}
      >
        {/* Left: weather icon + location title + tomorrow's forecast summary */}
        <div className="flex min-w-0 items-center gap-3">
          {!weather && !failed ? (
            <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-white/10 sm:h-9 sm:w-9" />
          ) : (
            <WeatherIcon
              kind={weather?.conditionKind ?? "cloudy"}
              isDay={weather?.isDay ?? true}
              className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
            />
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-white">
              Dromcollogher Weather
            </p>
            {!weather && !failed ? (
              <div className="mt-1 h-3.5 w-32 animate-pulse rounded bg-white/10" />
            ) : weather?.tomorrow ? (
              <p className="mt-0.5 truncate text-xs text-slate-300 tabular-nums">
                Tomorrow: {weather.tomorrow.tempMax}°C · {weather.tomorrow.condition}
              </p>
            ) : (
              <p className="mt-0.5 truncate text-xs text-slate-300">
                Forecast unavailable
              </p>
            )}
          </div>
        </div>

        {/* Right: live current temperature + condition */}
        {!weather && !failed ? (
          <div className="flex shrink-0 flex-col items-end gap-1" aria-busy="true">
            <div className="h-7 w-14 animate-pulse rounded bg-white/10" />
            <div className="h-3.5 w-16 animate-pulse rounded bg-white/10" />
          </div>
        ) : weather ? (
          <div className="shrink-0 text-right">
            <div className="text-2xl font-bold leading-none tracking-tight tabular-nums text-white sm:text-3xl">
              {weather.currentTemp}°C
            </div>
            <p className="mt-1 whitespace-nowrap text-xs text-slate-300">
              {weather.currentCondition}
            </p>
          </div>
        ) : null}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="weather-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <div
              className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/15 bg-slate-900 p-5 text-white shadow-2xl shadow-slate-950/60 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="weather-modal-title" className="text-lg font-semibold text-white">
                  Dromcollogher Weather
                </h2>
                <p className="text-xs text-slate-400">
                  Co. Limerick · Updates every 30 minutes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close weather forecast"
                className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {weather ? (
              <>
                {/* Current conditions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-4">
                    <WeatherIcon
                      kind={weather.conditionKind}
                      isDay={weather.isDay}
                      className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
                    />
                    <div>
                      <div className="text-4xl font-bold leading-none tracking-tight tabular-nums text-white sm:text-5xl">
                        {weather.currentTemp}°C
                      </div>
                      <p className="mt-1.5 text-sm text-slate-300">
                        {weather.currentCondition}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 text-right text-xs text-slate-300 tabular-nums">
                    <p>
                      Today:{" "}
                      <span className="font-semibold text-[#fda4af]">
                        H: {weather.todayHigh}°
                      </span>{" "}
                      <span className="font-semibold text-[#7dd3fc]">
                        L: {weather.todayLow}°
                      </span>
                    </p>
                    {weather.feelsLike !== null && (
                      <p>Feels like {weather.feelsLike}°C</p>
                    )}
                    <div className="flex items-center justify-end gap-3 text-slate-400">
                      {weather.humidity !== null && (
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                          {weather.humidity}%
                        </span>
                      )}
                      {weather.windSpeedKmh !== null && (
                        <span className="inline-flex items-center gap-1">
                          <Wind className="h-3.5 w-3.5" aria-hidden="true" />
                          {weather.windSpeedKmh} km/h
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Multi-day forecast (forecast[0] is identical to weather.tomorrow) */}
                {weather.forecast.length > 0 && (
                  <div className="mt-5 space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Upcoming Forecast
                    </h3>
                    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5">
                      {weather.forecast.map((day, idx) => (
                        <div
                          key={day.date}
                          className="flex items-center justify-between gap-3 px-4 py-3"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <WeatherIcon
                              kind={day.conditionKind}
                              className="h-6 w-6 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-slate-200">
                                {day.dayName}
                                {idx === 0 ? (
                                  <span className="ml-2 text-xs font-normal text-slate-400">
                                    (Tomorrow)
                                  </span>
                                ) : null}
                              </p>
                              <p className="truncate text-xs text-slate-400">
                                {day.condition}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums">
                            <span className="text-[#fda4af]">{day.tempMax}°</span>
                            <span className="text-slate-500"> / </span>
                            <span className="text-[#7dd3fc]">{day.tempMin}°</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Updated{" "}
                    {new Intl.DateTimeFormat("en-IE", {
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(weather.fetchedAt))}
                  </span>
                  <a
                    href={DROMCOLLOGHER_FORECAST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    forecast7.com
                  </a>
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-slate-300">
                Weather data is currently unavailable. Please try again shortly.
              </p>
            )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
