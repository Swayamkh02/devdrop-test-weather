export async function geocode(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.results?.length) throw new Error(`Unknown city: ${city}`);
  const { latitude, longitude, name } = data.results[0];
  return { latitude, longitude, name };
}
