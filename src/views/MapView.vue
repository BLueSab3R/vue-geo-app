<template>
  <MainLayout>
    <template #sidebar>
      <div class="sidebar-content">
        <input
          v-model="store.query"
          placeholder="Пошук населеного пункту…"
          class="search"
        />

        <div class="results" v-if="!store.selected">
          <PlaceCard
            v-for="p in store.filtered"
            :key="p.id"
            :place="p"
            @select="store.select"
          />
          <p v-if="store.loading">⏳ Завантаження…</p>
        </div>

        <PlaceDetails v-else :data="store.selected" @back="store.back" />
      </div>
    </template>

    <template #map>
      <l-map
        ref="mapComponent"
        :center="center"
        :bounds="mapBounds"
        :zoom="zoom"
        @ready="onMapReady"
        :useGlobalLeaflet="true"
      >
        <l-tile-layer :url="tileUrl" :attribution="tileAttrib" />
        <l-geo-json :geojson="geoJson" :options-style="stylePolygon" />
      </l-map>
    </template>
  </MainLayout>
</template>

<script setup>
import { ref, watch } from "vue";

import MainLayout from "@/layouts/MainLayout.vue";
import PlaceCard from "@/components/PlaceCard.vue";
import PlaceDetails from "@/components/PlaceDetails.vue";

import { toGeoJSON, getBounds } from "@/services/polygonService.ts";
import { usePlacesStore } from "@/store/usePlacesStore.ts";

import { LMap, LTileLayer, LGeoJson } from "@vue-leaflet/vue-leaflet";
import "leaflet/dist/leaflet.css";

import * as L from "leaflet";

const store = usePlacesStore();
store.loadAll();
//дістали координати для центроїдів

const geoJson = toGeoJSON();
const mapBounds = getBounds();

const query = ref("");

const mapComponent = ref(null);
const leafletMap = ref(null);
let selectionLayer = null;

watch(query, (q) => store.setQuery(q));

watch(
  () => store.selected,
  (sel) => {
    const m = leafletMap.value;
    if (!m) return;
    //видяляємо попередній контур
    if (selectionLayer) {
      m.removeLayer(selectionLayer);
      selectionLayer = null;
    }
    // тут вже додаємо контур
    // масштабуємо
    if (sel && sel.geojson) {
      selectionLayer = L.geoJSON(sel.geojson, {
        style: { color: "#ff6600", weight: 3, fillOpacity: 0.2 },
      }).addTo(m);
      const bounds = selectionLayer.getBounds();
      m.fitBounds(bounds, { maxZoom: 12 });
    } else {
      // якщо ми вийшли з деталей, це необхідно, щоб повернутись до усіх полігонів
      m.fitBounds(mapBounds);
    }
  }
);

const tileUrl =
  "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png";
const tileAttrib =
  '&copy; <a href="https://osm.org/copyright">OSM</a> contributors';

function stylePolygon(feature) {
  const id = feature.properties.id;
  const hue = (id * 137.508) % 360;
  return { color: `hsl(${hue}deg 60% 50%)`, weight: 2, fillOpacity: 0.35 };
}

let zoom = ref(6);
let center = ref([48, 31]);
const ready = ref(false);
//передаємо до карти дані
function onMapReady(m) {
  leafletMap.value = m;
  m.fitBounds(mapBounds);
}
</script>

<style scoped>
.sidebar-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px;
}

.search {
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 16px;
}

.results {
  flex: 1;
  overflow-y: auto;
}

.map-placeholder {
  width: 100%;
  height: 100%;
  background: #e3e3e3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #555;
}
</style>
