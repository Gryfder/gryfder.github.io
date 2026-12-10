<script setup lang="ts">
import { useElementBounding } from '@vueuse/core';
import { computed, ref } from 'vue';

import MALAYSIA_FLAG from '@/assets/icon/flag/malaysia.svg';
import SINGAPORE_FLAG from '@/assets/icon/flag/singapore.svg';
import TAIWAN_FLAG from '@/assets/icon/flag/taiwan.svg';
import UNITED_KINGDOM_FLAG from '@/assets/icon/flag/united-kingdom.svg';
import { FURSONA_FULL_NAME } from '@/model/fursona.model.js';

import CountryLabel from './CountryLabel.vue';

const selfRef = ref();
const { width } = useElementBounding(selfRef);

const isThin = computed(() => width.value < 500);
</script>

<template>
  <div ref="selfRef" class="home-header" :data-thin="isThin">
    <img src="@/assets/img/pfp.webp" />

    <div class="home-header-body">
      <div class="home-header-title">
        <b>{{ FURSONA_FULL_NAME }}</b>
        <span>Raven</span>
      </div>

      <div class="home-header-labels">
        <div>
          <CountryLabel :icon="SINGAPORE_FLAG" title="Singapore" />
          <CountryLabel :icon="MALAYSIA_FLAG" title="Malaysia" />
        </div>

        <div>
          <span>
            中文
            <img class="home-header-flag" :src="TAIWAN_FLAG" />
            +(潮/粵) / EN
            <img class="home-header-flag" :src="UNITED_KINGDOM_FLAG" />
          </span>
        </div>

        <div>
          <span>Disciple † ★</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-header {
  padding-inline: 1rem;
  gap: 1rem;

  display: flex;

  & > img {
    width: 10em;
    max-width: 100%;
    aspect-ratio: 1/1;

    border-radius: 1.5em;

    box-shadow: 0.2rem 0.2rem 1rem rgba(0, 0, 0, 0.25);
    object-fit: cover;
  }
  .home-header-body {
    gap: 1rem;
    display: flex;
    flex-direction: column;

    .home-header-title {
      min-height: 4rem;
      line-height: 1.2;
      display: flex;
      flex-direction: column;
      justify-content: center;

      & > b {
        font-weight: bold;
        font-size: 2.2rem;
      }
    }
    .home-header-labels {
      gap: 0.5rem;
      display: flex;
      flex-direction: column;

      & > div {
        gap: 0.2em;

        display: flex;
        align-items: center;
        justify-content: inherit;
        flex-wrap: wrap;
      }

      .home-header-flag {
        height: 0.8em;
      }
    }
  }

  &[data-thin='true'] {
    padding-top: 1rem;

    flex-direction: column;
    align-items: center;
    text-align: center;

    .home-header-body {
      .home-header-labels {
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
