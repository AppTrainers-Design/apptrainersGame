<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import PlayerStage from '@/components/player/PlayerStage.vue'
import PlayerToolbar from '@/components/player/PlayerToolbar.vue'
import PlayerControls from '@/components/player/PlayerControls.vue'
import PlayerDialog from '@/components/player/PlayerDialog.vue'
import PlayerOverlay from '@/components/player/PlayerOverlay.vue'
import RecCard from '@/components/player/RecCard.vue'
import GameRow from '@/components/games/GameRow.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { resetPlayer } from '@/stores/player'
import { games, otherGames, type GameId } from '@/data/games'

/*
 * 18 • مشغّل اللعبة: the 16:9 stage with its toolbar (focus, full screen, sound, restart,
 * share, heart), then the other four games. Leaving the page resets the player.
 */
const route = useRoute()
const { tier } = useBreakpoint()
const { t, to, gameName } = useLocale()
const game = computed(() => route.params.game as GameId)
const g = computed(() => games[game.value])
const others = computed(() => otherGames(game.value))

watch(game, () => resetPlayer())
onBeforeUnmount(resetPlayer)
</script>

<template>
  <DesktopPage v-if="tier === 'desktop'" :native="1178" :head="100">
    <h1 class="at-sr-only">{{ gameName(game) }}</h1>
    <section class="pd-shell" :aria-label="t('player.region')">
      <PlayerStage :game="game" />
      <PlayerToolbar :game="game" />
    </section>
    <div class="pd-head">
      <h2 class="pd-title">{{ t('games.youMayLike') }}</h2>
      <RouterLink :to="to.games()" class="pd-all">{{ t('games.allGames') }}</RouterLink>
    </div>
    <div class="pd-recs">
      <RecCard v-for="id in others" :key="id" :game="id" />
    </div>
  </DesktopPage>

  <CompactPage v-else :variant="tier">
    <h1 class="at-sr-only">{{ gameName(game) }}</h1>
    <section class="pc" :aria-label="t('player.region')">
      <PlayerStage :game="game" />
      <div class="pc-info">
        <RouterLink :to="to.details(game)" class="pc-icon" :aria-label="t('player.gameDetails', { name: gameName(game) })">
          <AppIcon :game="game" class="pc-icon-img" />
        </RouterLink>
        <p class="pc-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</p>
        <p class="pc-cat">{{ t(`categories.${g.category}`) }}</p>
        <SaveButton class="pc-save" :game="game" />
      </div>
      <PlayerControls variant="compact" class="pc-controls" />
    </section>
    <h2 class="pc-title" :class="`pc-title--${tier}`">{{ t('games.youMayLike') }}</h2>
    <ul class="at-list pc-rows">
      <li v-for="id in others" :key="id"><GameRow :game="id" :variant="tier" /></li>
    </ul>
  </CompactPage>

  <PlayerDialog :game="game" :variant="tier === 'desktop' ? 'desktop' : 'compact'" />
  <PlayerOverlay :game="game" :compact="tier !== 'desktop'" />
</template>

<style scoped>
/* desktop (1178 column) */
.pd-shell {
  overflow: hidden;
  border-radius: calc(24 * var(--u));
  background: var(--at-color-surface-card);
  box-shadow: 0 calc(4 * var(--u)) calc(14 * var(--u)) #14122e14;
}
.pd-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: calc(9 * var(--u));
  height: calc(48 * var(--u));
}
.pd-title {
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(25 * var(--u));
  line-height: calc(48 * var(--u));
}
.pd-all {
  color: var(--at-color-brand-primary);
  font-weight: 800;
  font-size: calc(17 * var(--u));
  line-height: calc(48 * var(--u));
}
.pd-all:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.pd-recs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: calc(18 * var(--u));
  margin-top: calc(8 * var(--u));
}

/* mobile & tablet */
.pc {
  overflow: hidden;
  border-radius: 20px;
  background: var(--at-color-surface-card);
}
.pc-info {
  position: relative;
  height: 74px;
}
.pc-icon {
  position: absolute;
  inset-inline-start: 13px;
  top: 11px;
  width: 52px;
  height: 52px;
  border-radius: 13.05px;
}
.pc-icon-img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
}
.pc-name,
.pc-cat {
  position: absolute;
  inset-inline: 81px 64px;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pc-name {
  top: 6px;
  color: var(--at-color-text-primary);
  font-weight: 800;
  font-size: 19px;
  line-height: 36px;
}
.pc-name.at-latin {
  font-weight: 900;
}
.pc-cat {
  top: 40px;
  color: var(--at-color-text-secondary);
  font-weight: 600;
  font-size: 14px;
  line-height: 26px;
}
.pc-save {
  position: absolute !important;
  inset-inline-end: 10px;
  top: 14px;
}
.pc-controls {
  height: 68px;
}
.pc-title {
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 800;
  font-size: 18px;
  line-height: 34px;
}
.pc-title--tablet {
  font-size: 22px;
}
.pc-rows {
  gap: 12px;
}
</style>
