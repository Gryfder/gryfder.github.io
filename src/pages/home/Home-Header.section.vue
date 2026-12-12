<script setup lang="ts">
import { useElementBounding } from '@vueuse/core';
import { computed, useTemplateRef } from 'vue';

import MALAYSIA_FLAG from '@/assets/icon/flag/malaysia.svg';
import SINGAPORE_FLAG from '@/assets/icon/flag/singapore.svg';
import TAIWAN_FLAG from '@/assets/icon/flag/taiwan.svg';
import UNITED_KINGDOM_FLAG from '@/assets/icon/flag/united-kingdom.svg';
import { FURSONA_FULL_NAME } from '@/model/fursona.model.js';

import TagChip from '@/components/TagChip.vue';

type ProfileTag = { label: string; icon?: string; alt?: string };

const PROFILE_TAGS: ProfileTag[] = [
  { icon: MALAYSIA_FLAG, label: 'Malaysia' },
  { icon: SINGAPORE_FLAG, label: 'Singapore' },
  { icon: TAIWAN_FLAG, alt: 'Taiwan', label: '中文 +(潮/粵)' },
  { icon: UNITED_KINGDOM_FLAG, alt: 'United Kingdom', label: 'EN' },
  { label: 'Disciple † ★' },
];

const selfRef = useTemplateRef('selfRef');
const { width } = useElementBounding(selfRef);
const isThin = computed(() => width.value < 500);
</script>

<template>
  <section
    ref="selfRef"
    class="home-header-section"
    aria-label="Profile header"
    :data-thin="isThin"
  >
    <div class="home-header-banner" aria-hidden="true">
      <img src="@/assets/gallery/gallery-13.png" />
    </div>

    <div class="home-header-content">
      <img
        class="home-header-avatar"
        src="@/assets/img/pfp.webp"
        :alt="`${FURSONA_FULL_NAME} avatar`"
      />

      <div class="home-header-body">
        <div class="home-header-title">
          <b>{{ FURSONA_FULL_NAME }}</b>
          <span>Chatham Raven</span>
        </div>

        <div class="home-header-labels">
          <TagChip v-for="tag in PROFILE_TAGS" :key="tag.label">
            <template v-if="tag.icon" #icon>
              <img :src="tag.icon" :alt="tag.alt ?? ''" />
            </template>
            {{ tag.label }}
          </TagChip>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.home-header-section {
  width: 100%;
  color: var(--color-text);

  .home-header-banner {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    min-height: 15rem;
    max-height: 30rem;
    overflow: hidden;

    background: linear-gradient(
      90deg,
      rgba(85, 104, 228, 0.7) 0%,
      rgba(85, 104, 228, 0.35) 100%
    );
    background-size: cover;
    background-position: center;

    & > img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    &::after {
      content: '';
      position: absolute;
      inset: auto 0 0;
      height: 55%;
      pointer-events: none;

      background: linear-gradient(
        to top,
        var(--color-background) 0%,
        color-mix(in srgb, var(--color-background) 60%, transparent) 40%,
        transparent 100%
      );
    }
  }

  .home-header-content {
    width: 100%;
    max-width: 50rem;
    margin-inline: auto;
    padding: 0 1rem 1.75rem;
    gap: 1.5rem;

    display: flex;
    align-items: flex-start;

    .home-header-avatar {
      width: 9rem;
      max-width: 100%;
      aspect-ratio: 1 / 1;
      margin-top: -3.5rem;
      z-index: 1;
      flex-shrink: 0;

      border-radius: 1.5rem;
      box-shadow:
        0 0 0 1px var(--color-border),
        0 8px 24px -4px rgba(0, 0, 0, 0.75);

      object-fit: cover;
    }

    .home-header-body {
      min-width: 0;
      padding-top: 1rem;
      gap: 0.85rem;

      display: flex;
      flex-direction: column;

      .home-header-title {
        gap: 0.15rem;
        line-height: 1.2;

        display: flex;
        flex-direction: column;
        justify-content: center;

        & > b {
          font-weight: 700;
          font-size: 2.1rem;
          line-height: 1.2;
        }

        & > span {
          opacity: 0.72;
          font-size: 0.95rem;
        }
      }

      .home-header-labels {
        gap: 0.45rem;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: 0.9rem;
      }
    }
  }

  &[data-thin='true'] {
    .home-header-content {
      gap: 0.85rem;

      flex-direction: column;
      align-items: center;
      text-align: center;

      .home-header-avatar {
        width: 7.75rem;
        margin-top: -3.5rem;
      }

      .home-header-body {
        padding-top: 0;
        align-items: center;

        .home-header-title > b {
          font-size: 1.85rem;
        }

        .home-header-labels {
          justify-content: center;
        }
      }
    }
  }
}
</style>
