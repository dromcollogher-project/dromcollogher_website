import { NextResponse } from "next/server";
import {
  DROMCOLLOGHER_FORECAST_URL,
  OPEN_METEO_URL,
  WEATHER_REVALIDATE_SECONDS,
  normalizeOpenMeteo,
  parseForecast7Html,
  type OpenMeteoResponse,
} from "@/lib/weather";

export const revalidate = 1800;

export async function GET() {
  try {
    const f7Res = await fetch(DROMCOLLOGHER_FORECAST_URL, {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: WEATHER_REVALIDATE_SECONDS },
    });

    if (f7Res.ok) {
      const html = await f7Res.text();
      const payload = parseForecast7Html(html);

      return NextResponse.json(payload, {
        headers: {
          "Cache-Control": `public, s-maxage=${WEATHER_REVALIDATE_SECONDS}, stale-while-revalidate=300`,
        },
      });
    }
  } catch (err) {
    console.warn("forecast7.com fetch failed, falling back to Open-Meteo:", err);
  }

  try {
    const res = await fetch(OPEN_METEO_URL, {
      next: { revalidate: WEATHER_REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream weather error: ${res.status}` },
        { status: 502 },
      );
    }

    const raw = (await res.json()) as OpenMeteoResponse;
    const payload = normalizeOpenMeteo(raw);

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": `public, s-maxage=${WEATHER_REVALIDATE_SECONDS}, stale-while-revalidate=300`,
      },
    });
  } catch (err) {
    console.error("Failed to fetch weather payload:", err);
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 },
    );
  }
}
