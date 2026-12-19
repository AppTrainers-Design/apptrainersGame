<script setup lang="ts">
import { computed } from 'vue'
import PlayerControls from './PlayerControls.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { games, type GameId } from '@/data/games'

/*
 * Player/Toolbar (84 tall, desktop): App Store icon (→ game page), name and category on the
 * right; heart, share, restart, sound, focus and full screen to the left. Figma px × var(--u).
 */
const props = defineProps<{ game: GameId }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
</script>

<template>
  <div class="bar">
    <RouterLink :to="to.details(game)" class="bar-icon" :aria-label="t('player.gameDetails', { name: gameName(game) })">
      <AppIcon :game="game" class="bar-icon-img" />
    </RouterLink>
    <div class="bar-text">
      <p class="bar-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</p>
      <p class="bar-cat">{{ t(`categories.${g.category}`) }}</p>
    </div>
    <SaveButton :game="game" tone="control" size="calc(48 * var(--u))" icon-size="calc(24 * var(--u))" />
    <PlayerControls variant="desktop" class="bar-controls" />
  </div>
</template>

<style scoped>
.bar {
  display: flex;
  align-items: center;
  height: calc(84 * var(--u));
  padding-inline: calc(20 * var(--u)) calc(18 * var(--u));
  background: var(--at-color-surface-card);
}
.bar-icon {
  flex: none;
  display: block;
  width: calc(58 * var(--u));
  height: calc(58 * var(--u));
  border-radius: calc(14 * var(--u));
  transition: transform 0.15s var(--at-ease);
}
.bar-icon:hover {
  transform: scale(1.04);
}
.bar-icon-img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
}
.bar-text {
  flex: 1;
  min-width: 0;
  align-self: stretch;
  position: relative;
  margin-inline: calc(14 * var(--u)) calc(16 * var(--u));
}
.bar-name,
.bar-cat {
  position: absolute;
  inset-inline: 0;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bar-name {
  top: calc(5 * var(--u));
  color: var(--at-color-text-player);
  font-weight: 800;
  font-size: calc(24 * var(--u));
  line-height: calc(43 * var(--u));
}
.bar-name.at-latin {
  font-weight: 900;
}
.bar-cat {
  top: calc(44 * var(--u));
  color: var(--at-color-text-hint);
  font-weight: 800;
  font-size: calc(16 * var(--u));
  line-height: calc(30 * var(--u));
}
.bar-controls {
  margin-inline-start: calc(12 * var(--u));
}
</style>
