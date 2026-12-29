export async function onRequestGet(context) {
  const apiKey = context.env.WEATHER_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "Weather service is not configured." }, { status: 503 });
  }

  const url = new URL(context.request.url);
  const city = (url.searchParams.get("city") || "").trim();

  if (!city || city.length > 100 || /[<>]/.test(city)) {
    return Response.json({ error: "Please provide a valid city name." }, { status: 400 });
  }

  const endpoint = new URL("https://api.weatherapi.com/v1/forecast.json");
  endpoint.searchParams.set("key", apiKey);
  endpoint.searchParams.set("q", city);
  endpoint.searchParams.set("days", "3");
  endpoint.searchParams.set("aqi", "no");
  endpoint.searchParams.set("alerts", "no");
  const language = url.searchParams.get("lang") === "en" ? "en" : "de";
  endpoint.searchParams.set("lang", language);

  try {
    const upstream = await fetch(endpoint.toString(), {
      headers: { "Accept": "application/json" }
    });
    const data = await upstream.json();

    if (!upstream.ok) {
      const message = data?.error?.message || "Weather provider request failed.";
      return Response.json({ error: message }, { status: upstream.status === 400 ? 404 : 502 });
    }

    return Response.json(data, {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600"
      }
    });
  } catch {
    return Response.json({ error: "Weather data is temporarily unavailable." }, { status: 502 });
  }
}
