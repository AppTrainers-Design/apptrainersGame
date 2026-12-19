<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocale } from '@/composables/useLocale'

/* Switches between Arabic and English on the same page (not part of the Arabic-only Figma file). */
const route = useRoute()
const { t, locale } = useLocale()
const target = computed(() => ({
  name: route.name ?? 'home',
  params: { ...route.params, locale: locale.value === 'ar' ? 'en' : 'ar' },
  query: route.query,
}))
</script>

<template>
  <RouterLink :to="target" class="lang" :lang="t('meta.languageCode')" :hreflang="t('meta.languageCode')">
    {{ t('meta.language') }}
  </RouterLink>
</template>

<style scoped>
.lang {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding-inline: 16px;
  border-radius: 18px;
  background: var(--at-color-surface-control);
  color: var(--at-color-text-secondary);
  font-weight: 800;
  font-size: 13px;
  transition: color 0.15s, background-color 0.15s;
}
.lang:hover {
  color: var(--at-color-text-primary);
  background: var(--at-color-border-subtle);
}
</style>
