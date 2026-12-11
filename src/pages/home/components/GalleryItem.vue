<script setup lang="ts">
import type { GALLERIES } from '@/model/gallery.model.js';

type Gallery = (typeof GALLERIES)[number];

defineProps<{ gallery: Gallery }>();
</script>

<template>
  <img class="gallery-item" :src="gallery.src" />
</template>

<style scoped lang="scss">
.gallery-item {
  width: max-content;
  flex: 1 1 8rem;
  height: 10rem;
  border-radius: 0.5rem;
  flex: 1;

  object-fit: cover;
  background: rgba(0, 0, 0, 0.5);

  @container gallery (max-width: 20rem) {
    height: 8rem;
  }
}
</style>
