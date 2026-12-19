<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'

/*
 * Section title with the pink "كل الألعاب" pill on the opposite side
 * (mobile 18px / pill 92×44, tablet 22px / pill 89×44, desktop 22px Black / white pill 120×48 × var(--u)).
 */
defineProps<{ title: string; variant: 'mobile' | 'tablet' | 'desktop'; link?: boolean }>()
const { t, to } = useLocale()
</script>

<template>
  <div class="shead" :class="`shead--${variant}`">
    <h2 class="shead-title">{{ title }}</h2>
    <RouterLink v-if="link" :to="to.games()" class="shead-link at-pill">{{ t('games.allGames') }}</RouterLink>
  </div>
</template>

<style scoped>
.shead {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
}
.shead-title {
  flex: 1;
  margin: 0;
  font-weight: 800;
  color: var(--at-color-text-primary);
}
.shead-link {
  flex: none;
  height: 44px;
  border-radius: 19px;
  background: var(--at-color-surface-brand-subtle);
  color: var(--at-color-text-action);
  font-weight: 800;
}
.shead--mobile .shead-title {
  font-size: 18px;
  line-height: 28px;
}
.shead--mobile .shead-link {
  width: 92px;
  font-size: 13px;
}
.shead--tablet {
  gap: 18px;
}
.shead--tablet .shead-title {
  font-size: 22px;
  line-height: 28px;
}
.shead--tablet .shead-link {
  width: 89px;
  font-size: 14px;
}
.shead--desktop {
  gap: calc(18 * var(--u));
  min-height: calc(48 * var(--u));
}
.shead--desktop .shead-title {
  font-weight: 900;
  font-size: calc(22 * var(--u));
  line-height: calc(48 * var(--u));
}
.shead--desktop .shead-link {
  width: calc(120 * var(--u));
  height: calc(48 * var(--u));
  border-radius: calc(24 * var(--u));
  background: var(--at-color-surface-card);
  color: var(--at-color-brand-primary);
  font-weight: 700;
  font-size: calc(17 * var(--u));
}
</style>
