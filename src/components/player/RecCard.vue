<script setup lang="ts">
import { computed } from 'vue'
import GamePoster from '@/components/games/GamePoster.vue'
import { useLocale } from '@/composables/useLocale'
import { games, type GameId } from '@/data/games'

/*
 * Player recommendation (281×88, desktop "ألعاب قد تعجبك" under the player): the card artwork
 * at 138×76 (the desktop card art scaled 0.424) clipped to 125×72, name and category.
 */
const props = defineProps<{ game: GameId }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
</script>

<template>
  <div class="at-cq">
    <RouterLink :to="to.details(game)" class="rec">
      <span class="rec-img">
        <span class="rec-panel"><GamePoster :game="game" variant="desktop" /></span>
      </span>
      <span class="rec-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</span>
      <span class="rec-cat">{{ t(`categories.${g.category}`) }}</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.rec {
  --u: calc(100cqw / 281);
  position: relative;
  display: block;
  height: calc(88 * var(--u));
  overflow: hidden;
  border: 1px solid var(--at-color-border-card);
  border-radius: calc(18 * var(--u));
  background: var(--at-color-surface-card);
  transition: border-color 0.15s, transform 0.2s var(--at-ease);
}
.rec:hover {
  border-color: #d9d9e6;
  transform: translateY(-2px);
}
.rec-img {
  position: absolute;
  inset-inline-start: calc(8 * var(--u));
  top: calc(6 * var(--u));
  width: calc(125 * var(--u));
  height: calc(72 * var(--u));
  overflow: hidden;
  border-radius: calc(12 * var(--u));
}
.rec-panel {
  /* 138 × 75.98 = the 325.7 × 179.32 desktop card art at 0.4237 */
  --u: calc(100cqw / 663.27);
  position: absolute;
  left: calc(-7 * 100cqw / 281);
  top: 0;
  width: calc(325.7 * var(--u));
  height: calc(179.32 * var(--u));
  border-radius: calc(8.528 * 100cqw / 281);
}
.rec-name,
.rec-cat {
  position: absolute;
  inset-inline-start: calc(143 * var(--u));
  inset-inline-end: calc(8 * var(--u));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rec-name {
  top: calc(6 * var(--u));
  color: var(--at-color-text-player);
  font-weight: 800;
  font-size: calc(17 * var(--u));
  line-height: calc(40 * var(--u));
}
.rec-name.at-latin {
  font-weight: 900;
}
.rec-cat {
  top: calc(44 * var(--u));
  color: var(--at-color-text-caption);
  font-weight: 800;
  font-size: calc(14 * var(--u));
  line-height: calc(30 * var(--u));
}
</style>
