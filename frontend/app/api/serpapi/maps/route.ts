import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const key = process.env.SERPAPI_API_KEY;
  if (!key) return NextResponse.json({ local_results: [] });

  const q = new URL(request.url).searchParams.get("q")?.trim();
  if (!q || q.length > 160) {
    return NextResponse.json({ error: "Invalid search" }, { status: 400 });
  }

  const params = new URLSearchParams({
    engine: "google_maps", q, type: "search", api_key: key,
  });
  try {
    const res = await fetch("https://serpapi.com/search.json?" + params, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    const results = Array.isArray(data.local_results) ? data.local_results : [];
    return NextResponse.json({
      local_results: results.slice(0, 3).map(
        ({ title, address, rating, reviews }: Record<string, unknown>) =>
          ({ title, address, rating, reviews })
      ),
    });
  } catch {
    return NextResponse.json({ error: "Facility search unavailable" }, { status: 502 });
  }
}
