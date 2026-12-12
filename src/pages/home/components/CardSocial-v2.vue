<script setup lang="ts">
import type { SocialType } from '@/model/social.model';

const { useThin = false } = defineProps<{
  item: SocialType;
  useThin?: boolean;
}>();
</script>

<template>
  <a
    class="card-social-v2"
    :data-thin="useThin"
    :href="item.href"
    :title="item.title"
    :aria-label="item.title"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img :src="item.icon" alt="" />
  </a>
</template>

<style lang="scss" scoped>
.card-social-v2 {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  aspect-ratio: 1 / 1;

  display: grid;
  place-items: center;
  flex-shrink: 0;

  text-decoration: none;
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  box-shadow: 0 3px 10px -2px var(--color-shadow);

  transition:
    transform 200ms ease,
    background-color 200ms ease,
    border-color 200ms ease,
    box-shadow 200ms ease;

  &[data-thin='true'] {
    width: 2.5rem;
    height: 2.5rem;
  }

  & > img {
    width: 48%;
    height: 48%;
    display: block;
    object-fit: contain;
  }

  &:hover,
  &:focus-visible {
    outline: none;
    background: var(--color-surface-hover);
    border-color: var(--color-border-hover);
    transform: translateY(-1px) scale(1.03);
    box-shadow: 0 6px 16px -2px var(--color-shadow);
  }

  &:active {
    transform: translateY(0) scale(0.97);
  }
}
</style>
