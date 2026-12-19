<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import GameHero from '@/components/games/GameHero.vue'
import GameFeature from '@/components/games/GameFeature.vue'
import YouMayLike from '@/components/games/YouMayLike.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { categories, nextGames, type CategoryId } from '@/data/games'

/* 07–11 • التصنيفات: the category's game as the hero, then "ألعاب قد تعجبك". */
const route = useRoute()
const { tier } = useBreakpoint()
const { t } = useLocale()
const category = computed(() => route.params.category as CategoryId)
const game = computed(() => categories[category.value].game)
const title = computed(() => t(`categories.${category.value}`))
</script>

<template>
  <DesktopPage v-if="tier === 'desktop'" :head="166" :title="title">
    <GameHero :key="game" :game="game" context="browse" />
    <YouMayLike class="cat-related" :games="nextGames(game)" variant="desktop" />
  </DesktopPage>

  <CompactPage v-else :variant="tier" :title="title">
    <GameFeature :key="game" :game="game" context="browse" :variant="tier" />
    <YouMayLike :games="nextGames(game)" :variant="tier" />
  </CompactPage>
</template>

<style scoped>
.cat-related {
  margin-top: calc(37.3 * var(--u));
}
</style>
