import { defineStore } from "pinia";
import { getCentroids } from "@/services/polygonService";
import { fetchPlace } from "@/services/nominatimService.ts";

interface Place {
  id: number; // id полігона
  displayName: string; // name з Nominatim
  lat: number;
  lon: number;
  geojson?: any; // контур населеного пункту
  details?: any; // повна відповідь
}

export const usePlacesStore = defineStore("places", {
  state: () => ({
    centroids: getCentroids(), // [{id, name, lat, lon}]
    places: new Map<number, Place>(),
    loading: false,
    error: null as string | null,
    query: "",
    selectedId: null as number | null,
    details: new Map<number, any>(),
  }),
  getters: {
    filtered(state) {
      const q = state.query.toLowerCase();
      return Array.from(state.places.values()).filter((p) =>
        p.displayName.toLowerCase().includes(q)
      );
    },
    selected(state) {
      return state.selectedId ? state.details.get(state.selectedId) : null;
    },
  },
  actions: {
    async loadAll() {
      this.loading = true;
      for (const c of this.centroids) {
        if (!this.places.has(c.id)) {
          try {
            const p = await fetchPlace(c.lat, c.lon);
            this.places.set(c.id, {
              id: c.id,
              lat: c.lat,
              lon: c.lon,
              displayName: p.display_name,
              geojson: p.geojson,
            });
            // Nominatim радить ≤1 запит/сек → робимо паузу
            await new Promise((r) => setTimeout(r, 1100));
          } catch (e: any) {
            this.error = e.message;
            break;
          }
        }
      }
      this.loading = false;
    },
    setQuery(q: string) {
      this.query = q;
    },

    async select(id: number) {
      // передали дані до state, запам'ятали картку
      this.selectedId = id;
      if (!this.details.has(id)) {
        const p = this.places.get(id);
        if (!p) return;
        this.loading = true;
        try {
          const full = await fetchPlace(p.lat, p.lon);
          this.details.set(id, full);
        } finally {
          this.loading = false;
        }
      }
    },

    back() {
      this.selectedId = null;
    },
  },
});
