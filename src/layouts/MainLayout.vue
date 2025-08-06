<template>
  <div class="layout">
    <aside class="sidebar">
      <slot name="sidebar" />
    </aside>
    <main class="map">
      <slot name="map" />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  width: 100vw;
}

.sidebar {
  width: 350px;
  background-color: #fff;
  border-right: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.map {
  flex: 1;
  position: relative;
}
</style>
