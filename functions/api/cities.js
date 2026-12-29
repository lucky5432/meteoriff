export async function onRequestGet(context) {
  const apiKey = context.env.WEATHER_API_KEY;
  if (!apiKey) return Response.json({ error: "Weather service is not configured." }, { status: 503 });

  const query = (new URL(context.request.url).searchParams.get("q") || "").trim();
  if (query.length < 2 || query.length > 80 || /[<>]/.test(query)) {
    return Response.json({ error: "Enter at least two valid characters." }, { status: 400 });
  }

  const endpoint = new URL("https://api.weatherapi.com/v1/search.json");
  endpoint.searchParams.set("key", apiKey);
  endpoint.searchParams.set("q", query);

  try {
    const upstream = await fetch(endpoint.toString());
    const data = await upstream.json();
    if (!upstream.ok) return Response.json({ error: data?.error?.message || "City search failed." }, { status: 502 });
    return Response.json(data, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600, stale-while-revalidate=1200" }
    });
  } catch {
    return Response.json({ error: "City search is temporarily unavailable." }, { status: 502 });
  }
}
