<script setup lang="ts">
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import DesktopGameCard from '@/components/games/DesktopGameCard.vue'
import PromoCard from '@/components/games/PromoCard.vue'
import GameCard from '@/components/games/GameCard.vue'
import CategoryPills from '@/components/games/CategoryPills.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { developerUrl, gameOrder } from '@/data/games'

/* 02 • كل الألعاب: the five games (desktop adds the App Store tile), categories on mobile/tablet. */
const { tier } = useBreakpoint()
const { t } = useLocale()
</script>

<template>
  <DesktopPage v-if="tier === 'desktop'" :head="212" :title="t('games.title')" :subtitle="t('games.subtitle')">
    <div class="games-grid">
      <DesktopGameCard v-for="id in gameOrder" :key="id" :game="id" />
      <PromoCard />
    </div>
  </DesktopPage>

  <CompactPage v-else :variant="tier" :title="t('games.title')">
    <CategoryPills :variant="tier" />
    <div :class="tier === 'tablet' ? 'at-grid-tablet' : 'at-grid-mobile'">
      <GameCard v-for="id in gameOrder" :key="id" :game="id" :variant="tier" />
    </div>
    <a class="at-store-pill games-store" :href="developerUrl" target="_blank" rel="noopener">{{ t('games.allOnAppStore') }}</a>
  </CompactPage>
</template>

<style scoped>
.games-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: calc(48.4 * var(--u)) calc(24 * var(--u));
}
.games-store {
  border-radius: 24px;
}
</style>
