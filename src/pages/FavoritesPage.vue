<script setup lang="ts">
import { computed } from 'vue'
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import GameRow from '@/components/games/GameRow.vue'
import EmptyState from '@/components/games/EmptyState.vue'
import TryPoster from '@/components/home/TryPoster.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { favorites } from '@/stores/favorites'

/*
 * 03 • المفضلة: saved games as rows (desktop: beside the "جرّب ألعابنا" poster) and
 * "تصفّح كل الألعاب". With nothing saved it becomes "لسّه ما حفظت ألعاب" (8:25).
 */
const { tier } = useBreakpoint()
const { t, to } = useLocale()
const saved = computed(() => favorites.list())
</script>

<template>
  <template v-if="tier === 'desktop'">
    <DesktopPage v-if="saved.length" :head="205.67" :title="t('favorites.title')" :subtitle="t('favorites.subtitle')">
      <div class="fav">
        <div class="fav-main">
          <TransitionGroup tag="ul" name="fav-row" class="at-list fav-list">
            <li v-for="id in saved" :key="id"><GameRow :game="id" variant="desktop" shadow /></li>
          </TransitionGroup>
          <RouterLink :to="to.games()" class="fav-browse at-pill">{{ t('games.browseAll') }}</RouterLink>
        </div>
        <TryPoster />
      </div>
    </DesktopPage>
    <DesktopPage v-else :head="159" :title="t('favorites.title')">
      <EmptyState kind="favorites" variant="desktop" />
    </DesktopPage>
  </template>

  <CompactPage v-else :variant="tier" :title="t('favorites.title')">
    <template v-if="saved.length">
      <TransitionGroup tag="ul" name="fav-row" class="at-list fav-rows" :class="`fav-rows--${tier}`">
        <li v-for="id in saved" :key="id"><GameRow :game="id" :variant="tier" /></li>
      </TransitionGroup>
      <RouterLink :to="to.games()" class="fav-cta at-pill">{{ t('games.browseAll') }}</RouterLink>
    </template>
    <EmptyState v-else kind="favorites" :variant="tier" />
  </CompactPage>
</template>

<style scoped>
.fav {
  display: grid;
  grid-template-columns: calc(734.517 * var(--u)) calc(318.016 * var(--u));
  column-gap: calc(27.467 * var(--u));
  align-items: start;
}
.fav-main {
  display: flex;
  flex-direction: column;
  gap: calc(14.672 * var(--u));
}
.fav-list {
  gap: calc(14.672 * var(--u));
}
.fav-browse {
  height: calc(53.186 * var(--u));
  border-radius: calc(26.593 * var(--u));
  background: var(--at-color-surface-card);
  color: var(--at-color-brand-primary);
  font-weight: 700;
  font-size: calc(15.589 * var(--u));
}
.fav-rows {
  gap: 10px;
}
.fav-rows--tablet {
  gap: 12px;
}
.fav-cta {
  height: 48px;
  border-radius: 24px;
  background: var(--at-color-brand-primary);
  color: #fff;
  font-weight: 800;
  font-size: 16px;
}
.fav-row-leave-active {
  transition: opacity 0.2s, transform 0.2s var(--at-ease);
}
.fav-row-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
