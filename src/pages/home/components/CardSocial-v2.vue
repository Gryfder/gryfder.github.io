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
  background: rgba(245, 248, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.65);
  box-shadow: 0 3px 10px -2px rgba(15, 30, 75, 0.14);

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
    background: #ffffff;
    border-color: rgba(255, 255, 255, 0.95);
    transform: translateY(-1px) scale(1.03);
    box-shadow: 0 6px 16px -2px rgba(15, 30, 75, 0.22);
  }

  &:active {
    transform: translateY(0) scale(0.97);
  }
}
</style>
