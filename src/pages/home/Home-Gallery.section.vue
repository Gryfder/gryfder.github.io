<script setup lang="ts">
import { useElementBounding } from '@vueuse/core';
import { computed, useTemplateRef } from 'vue';

import { GALLERIES } from '@/model/gallery.model';

import GalleryItem from './components/GalleryItem.vue';
import SectionTitle from './components/SectionTitle.vue';

const selfRef = useTemplateRef('selfRef');
const { width } = useElementBounding(selfRef);
const isThin = computed(() => width.value < 500);
</script>

<template>
  <section ref="selfRef" class="home-gallery-section">
    <SectionTitle :style="{ textAlign: isThin ? 'center' : 'left' }">
      Gallery
    </SectionTitle>
    <div class="section-gallery-items">
      <GalleryItem
        v-for="gallery of GALLERIES"
        :key="gallery.src"
        :gallery="gallery"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.home-gallery-section {
  width: 100%;
  max-width: 50rem;
  margin-inline: auto;
  padding: 0 1rem 2rem;
  gap: 1rem;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  container: gallery / inline-size;

  .section-gallery-items {
    width: 100%;
    min-height: 10rem;
    gap: 0.5rem;

    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
  }

  @container gallery (max-width: 20rem) {
    .section-gallery-items {
      min-height: 8rem;
    }
  }
}
</style>
