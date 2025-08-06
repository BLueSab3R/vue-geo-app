<script setup lang="ts">
import type { PropType } from "vue";
defineProps({
  place: {
    type: Object as PropType<{ id: number; displayName: string }>,
    required: true,
  },
});
const emit = defineEmits<{ select: [number] }>();
</script>

<template>
  <div class="card" @click="emit('select', place.id)">
    <h4>{{ place.displayName }}</h4>
    <small>ID полігона: {{ place.id }}</small>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 8px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: 0.2s;
}
.card:hover {
  background: #f0f0f0;
}
</style>
