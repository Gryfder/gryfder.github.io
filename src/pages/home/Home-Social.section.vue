<script setup lang="ts">
import { useElementBounding } from '@vueuse/core';
import { computed, useTemplateRef } from 'vue';

import { SOCIALS } from '@/model/social.model.js';

import CardSocialV2 from './components/CardSocial-v2.vue';

const selfRef = useTemplateRef('selfRef');
const { width } = useElementBounding(selfRef);
const isThin = computed(() => width.value < 500);
</script>

<template>
  <section ref="selfRef" class="home-social-section">
    <div class="section-socials">
      <CardSocialV2
        v-for="social of SOCIALS"
        :key="social.title"
        :item="social"
        :use-thin="isThin"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.home-social-section {
  width: 100%;
  max-width: 50rem;
  margin-inline: auto;
  padding-inline: 1rem;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  .section-socials {
    max-width: 100%;
    padding: 0.6rem;
    gap: 0.6rem;
    box-sizing: border-box;

    display: flex;
    flex-wrap: wrap;
    justify-content: center;

    border-radius: 1rem;
  }
}
</style>
