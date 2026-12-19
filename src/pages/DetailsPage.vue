<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import GameHero from '@/components/games/GameHero.vue'
import GameFeature from '@/components/games/GameFeature.vue'
import HowToPlay from '@/components/games/HowToPlay.vue'
import TryAlso from '@/components/games/TryAlso.vue'
import YouMayLike from '@/components/games/YouMayLike.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { nextGames, type GameId } from '@/data/games'

/*
 * 12–16 • تفاصيل اللعبة: the hero with "العب الآن" and the App Store button, "كيف تلعب؟"
 * and "جرّب أيضًا" (desktop) or "ألعاب قد تعجبك" (mobile/tablet).
 */
const route = useRoute()
const { tier } = useBreakpoint()
const { t, gameName } = useLocale()
const game = computed(() => route.params.game as GameId)
</script>

<template>
  <DesktopPage v-if="tier === 'desktop'" :head="166" :title="t('details.title')">
    <GameHero :key="game" :game="game" context="details" />
    <div class="det">
      <HowToPlay :game="game" variant="desktop" />
      <TryAlso :game="game" />
    </div>
  </DesktopPage>

  <CompactPage v-else :variant="tier">
    <h1 class="at-sr-only">{{ t('details.title') }} — {{ gameName(game) }}</h1>
    <GameFeature :key="game" :game="game" context="details" :variant="tier" />
    <HowToPlay :game="game" :variant="tier" />
    <YouMayLike :games="nextGames(game)" :variant="tier" />
  </CompactPage>
</template>

<style scoped>
.det {
  display: grid;
  grid-template-columns: calc(687.75 * var(--u)) calc(368.634 * var(--u));
  column-gap: calc(23.616 * var(--u));
  margin-top: calc(34.3 * var(--u));
}
</style>
