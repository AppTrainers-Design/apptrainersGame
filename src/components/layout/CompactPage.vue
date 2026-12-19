<script setup lang="ts">
/*
 * Mobile and tablet page body under the header: page padding and the vertical rhythm of the
 * responsive spec (mobile 10/16/16 with 10 between blocks, tablet 18/32/32 with 16).
 */
defineProps<{ variant: 'mobile' | 'tablet'; title?: string }>()
</script>

<template>
  <div class="cpage" :class="`cpage--${variant}`">
    <h1 v-if="title" class="cpage-title">{{ title }}</h1>
    <slot />
  </div>
</template>

<style scoped>
.cpage {
  display: flex;
  flex-direction: column;
}
.cpage-title {
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 800;
}
.cpage--mobile {
  gap: 10px;
  padding: 10px 16px 16px;
}
.cpage--mobile .cpage-title {
  font-size: 18px;
  line-height: 28px;
}
.cpage--tablet {
  gap: 16px;
  padding: 18px 32px 32px;
}
.cpage--tablet .cpage-title {
  font-size: 22px;
  line-height: 32px;
}
</style>
