<script setup lang="ts">
import type { PropType } from "vue";
defineProps({
  data: { type: Object as PropType<any>, required: true },
});
const emit = defineEmits<{ back: [] }>();
</script>

<template>
  <div class="details">
    <h2>{{ data.name || data.display_name }}</h2>
    <p><strong>Координати:</strong> {{ data.lat }}, {{ data.lon }}</p>
    <p><strong>Країна:</strong> {{ data.address.country }}</p>
    <p><strong>Область:</strong> {{ data.address.state }}</p>
    <p>
      <strong>Нас. пункт:</strong>
      {{ data.address.city || data.address.town || data.address.village }}
    </p>
    <p><strong>Поштовий індекс:</strong> {{ data.address.postcode }}</p>

    <button @click="emit('back')">🔙 Назад</button>
  </div>
</template>

<style scoped>
.details {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
button {
  margin-top: auto;
}
</style>
