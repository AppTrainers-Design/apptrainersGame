<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { useLocale } from '@/composables/useLocale'
import { games, nextGames, type GameId } from '@/data/games'

/* Desktop "جرّب أيضًا" card (368.6×374.1): the next three games, chevron in the current game's colour. */
const props = defineProps<{ game: GameId }>()
const { t, to, gameName } = useLocale()
const list = computed(() => nextGames(props.game))
const accent = computed(() => games[props.game].color)
</script>

<template>
  <section class="also">
    <h2 class="also-title">{{ t('details.tryAlso') }}</h2>
    <RouterLink v-for="(id, i) in list" :key="id" :to="to.details(id)" class="also-row" :style="{ top: `calc(${77.94 + i * 90.79} * var(--u))` }">
      <AppIcon :game="id" class="also-icon" />
      <span class="also-name">{{ gameName(id) }}</span>
      <span class="also-cat">{{ t(`categories.${games[id].category}`) }}</span>
      <span class="also-chevron" :style="{ color: accent }" aria-hidden="true">‹</span>
    </RouterLink>
  </section>
</template>

<style scoped>
.also {
  position: relative;
  height: calc(374.136 * var(--u));
  background: var(--at-color-surface-card);
  border-radius: calc(20.174 * var(--u));
  filter: drop-shadow(0 calc(4.585 * var(--u)) calc(6.419 * var(--u)) #1c0f3b14);
}
.also-title {
  position: absolute;
  inset-inline-start: calc(29.34 * var(--u));
  top: calc(20.17 * var(--u));
  margin: 0;
  line-height: calc(50.435 * var(--u));
  font-size: calc(22.925 * var(--u));
  font-weight: 900;
  color: var(--at-color-text-primary);
}
.also-row {
  position: absolute;
  left: calc(17.42 * var(--u));
  right: calc(17.42 * var(--u));
  height: calc(80.696 * var(--u));
  border-radius: calc(20.174 * var(--u));
  transition: background-color 0.15s;
}
.also-row:hover {
  background: var(--at-color-surface-canvas);
}
.also-icon {
  position: absolute !important;
  inset-inline-start: calc(11.92 * var(--u));
  top: calc(8.25 * var(--u));
  width: calc(62.356 * var(--u));
  height: calc(62.356 * var(--u));
  border-radius: calc(14.03 * var(--u));
}
.also-name,
.also-cat {
  position: absolute;
  inset-inline-start: calc(90.79 * var(--u));
  white-space: nowrap;
}
.also-name {
  top: calc(6.42 * var(--u));
  line-height: calc(36.68 * var(--u));
  font-size: calc(17.423 * var(--u));
  font-weight: 900;
  color: var(--at-color-text-primary);
}
.also-cat {
  top: calc(39.43 * var(--u));
  line-height: calc(28.427 * var(--u));
  font-size: calc(13.755 * var(--u));
  font-weight: 700;
  color: var(--at-color-text-secondary);
}
.also-chevron {
  position: absolute;
  inset-inline-end: calc(4.59 * var(--u));
  top: calc(11 * var(--u));
  width: calc(30.261 * var(--u));
  line-height: calc(53.186 * var(--u));
  text-align: center;
  font-family: var(--at-font-nunito);
  font-weight: 900;
  font-size: calc(29.344 * var(--u));
  /* keep the glyph's own direction: Figma draws ‹ pointing left in Arabic */
  direction: ltr;
  unicode-bidi: isolate;
}
[dir='ltr'] .also-chevron {
  transform: scaleX(-1);
}
</style>
