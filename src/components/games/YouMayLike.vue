<script setup lang="ts">
import SectionHead from './SectionHead.vue'
import GameCard from './GameCard.vue'
import DesktopGameCard from './DesktopGameCard.vue'
import { useLocale } from '@/composables/useLocale'
import type { GameId } from '@/data/games'

/* "ألعاب قد تعجبك" + "كل الألعاب", then three cards (2 columns on phones, 3 on tablet and desktop). */
defineProps<{ games: GameId[]; variant: 'mobile' | 'tablet' | 'desktop' }>()
const { t } = useLocale()
</script>

<template>
  <section class="yml" :class="`yml--${variant}`">
    <SectionHead :title="t('games.youMayLike')" :variant="variant" link />
    <div v-if="variant === 'desktop'" class="yml-grid">
      <DesktopGameCard v-for="id in games" :key="id" :game="id" />
    </div>
    <div v-else :class="variant === 'tablet' ? 'at-grid-tablet' : 'at-grid-mobile'">
      <GameCard v-for="id in games" :key="id" :game="id" :variant="variant" />
    </div>
  </section>
</template>

<style scoped>
.yml {
  display: flex;
  flex-direction: column;
}
.yml--mobile {
  gap: 10px;
}
.yml--tablet {
  gap: 16px;
}
.yml--desktop {
  gap: calc(36 * var(--u));
}
.yml-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: calc(48.4 * var(--u)) calc(24 * var(--u));
}
</style>
