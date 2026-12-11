<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { computed, ref } from 'vue';

import HomeGallerySection from './Home-Gallery.section.vue';
import HomeHeaderSection from './Home-Header.section.vue';
import HomeSocialSection from './Home-Social.section.vue';

const selfRef = ref<HTMLDivElement>();
const { width } = useElementSize(selfRef);
const selfWide = computed(() => width.value > 810);
</script>

<template>
  <div ref="selfRef" class="page-home" :data-wide="selfWide">
    <div class="page-home-body">
      <HomeHeaderSection />
      <HomeSocialSection />
      <HomeGallerySection />
    </div>
  </div>
</template>

<style scoped lang="scss">
.page-home {
  width: 100%;
  min-height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;

  background: radial-gradient(circle at 50% 6rem, #5568e4, transparent 30%);
  background: radial-gradient(
    ellipse 60% 25rem at 50% 0rem,
    rgba(85, 104, 228, 0.3),
    transparent 70%
  );

  .page-home-body {
    width: 100%;
    z-index: 1;
    gap: 2rem;
    padding-bottom: 10rem;

    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
  }
}
</style>
