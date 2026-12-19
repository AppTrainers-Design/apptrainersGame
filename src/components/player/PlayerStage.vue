<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { player } from '@/stores/player'
import type { GameId } from '@/data/games'

/*
 * "Game Embed • 16:9 • contain": the dark stage the game is embedded in (#161724).
 * The web build of each game mounts here; the design shows the empty stage, and so does this
 * build. `player.round` remounts it when the game restarts.
 */
defineProps<{ game: GameId }>()
const { t, gameName } = useLocale()
</script>

<template>
  <div :key="`${game}-${player.round}`" class="stage" role="region" :aria-label="t('player.stage', { name: gameName(game) })" :data-muted="player.muted || undefined" />
</template>

<style scoped>
.stage {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: var(--at-color-surface-player);
}
</style>
