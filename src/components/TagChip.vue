<script setup lang="ts">
defineSlots<{ default?: () => unknown; icon?: () => unknown }>();
</script>

<template>
  <span class="tag-chip">
    <span v-if="$slots.icon" class="tag-chip-icon">
      <slot name="icon" />
    </span>

    <slot />
  </span>
</template>

<style lang="scss" scoped>
.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  padding: 0.3em 0.6em;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.3;

  background: rgba(245, 248, 255, 0.62);

  .tag-chip-icon {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;

    :slotted(img) {
      height: 0.9em;
      width: auto;
      border-radius: 2px;
      display: block;
    }

    :slotted(svg) {
      height: 0.9em;
      width: auto;
      display: block;
    }
  }

  .tag-chip-icon:empty {
    display: none;
  }
}
</style>
