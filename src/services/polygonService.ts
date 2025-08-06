import bbox from "@turf/bbox";

import { Feature, FeatureCollection, Polygon } from "geojson";

import pointOnFeature from "@turf/point-on-feature";

import polygonsRaw from "@/data/polygons.json";

const polygons = polygonsRaw;

export function toGeoJSON() {
  //перетворюємо на потрібний формат
  const features = polygons.map((p) => {
    const coordinates = [p.polygon.map((pt) => [pt.lng, pt.lat])];
    return {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates,
      },
      properties: {
        id: p.id,
        name: p.name,
      },
    };
  });
  return { type: "FeatureCollection", features };
}

export function getBounds() {
  // Робимо деструктуризацію завдяки bbox
  const [minX, minY, maxX, maxY] = bbox(toGeoJSON());
  return [
    [minY, minX],
    [maxY, maxX],
  ];
}

export function getCentroids() {
  // треба, щоб точка була всередині полігону - pointOnFeature
  const geo = toGeoJSON();
  return geo.features.map((f) => {
    const p = pointOnFeature(f);
    return {
      id: f.properties.id,
      name: f.properties.name,
      lat: p.geometry.coordinates[1],
      lon: p.geometry.coordinates[0],
    };
  });
}
