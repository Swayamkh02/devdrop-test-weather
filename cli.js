#!/usr/bin/env node
import { geocode } from "./geocode.js";
import { forecast } from "./forecast.js";

const city = process.argv[2];
if (!city) {
  console.error("Usage: weather <city>");
  process.exit(1);
}
const place = await geocode(city);
const now = await forecast(place);
console.log(`${place.name}: ${now.temperature_2m}°C, wind ${now.wind_speed_10m} km/h`);
