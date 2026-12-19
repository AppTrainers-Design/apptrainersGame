<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { pillCategoryOrder } from '@/data/games'

/* Mobile/Categories and Tablet/Categories: five equal pills, أركيد first (rightmost in RTL). */
defineProps<{ variant: 'mobile' | 'tablet' }>()
const { t, to } = useLocale()
</script>

<template>
  <nav class="cats" :class="`cats--${variant}`" :aria-label="t('nav.categories')">
    <RouterLink v-for="c in pillCategoryOrder" :key="c" :to="to.category(c)" class="cats-pill at-pill" active-class="cats-pill--on">
      {{ t(`categoriesShort.${c}`) }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.cats {
  display: flex;
  gap: 6px;
}
.cats-pill {
  flex: 1 1 0;
  min-width: 0;
  height: 44px;
  border: 1px solid var(--at-color-border-card);
  border-radius: 20px;
  background: var(--at-color-surface-card);
  color: var(--at-color-text-primary);
  font-weight: 800;
  font-size: 12px;
}
.cats--tablet .cats-pill {
  font-size: 14px;
}
.cats-pill:hover {
  border-color: #d9d9e6;
}
.cats-pill--on {
  background: var(--at-color-brand-primary);
  border-color: var(--at-color-brand-primary);
  color: #fff;
}
</style>
