// src/services/nominatimService.ts
import axios from "axios";

const cache = new Map();

export async function fetchPlace(lat: number, lon: number) {
  // ключ для кешу, для точності обраховуємо, щоб не було дублів

  const key = `details:${lat.toFixed(5)},${lon.toFixed(5)}`;
  if (cache.has(key)) return cache.get(key);

  const url = "https://nominatim.openstreetmap.org/reverse";
  const params = {
    format: "json",
    lat,
    lon,
    zoom: 14,
    addressdetails: 1,
    polygon_geojson: 1,
    extratags: 1,
    namedetails: 1,
    "accept-language": "uk",
    email: "test@example.com",
  };

  const { data } = await axios.get(url, {
    params,
  });
  cache.set(key, data);
  return data;
}
