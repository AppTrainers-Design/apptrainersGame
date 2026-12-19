<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { favorites } from '@/stores/favorites'
import { icon } from '@/data/assets'
import type { GameId } from '@/data/games'

/*
 * The heart (Figma "Actions/Save"), bound to favourites by game: filled when saved.
 * `size` is the visible circle, `hit` an optional larger tap area around it (44px on touch),
 * `iconSize` the heart. All are CSS lengths so scaled cards can pass calc(… * var(--u)).
 */
const props = withDefaults(
  defineProps<{ game: GameId; size?: string; iconSize?: string; hit?: string; tone?: 'white' | 'control' | 'none'; list?: boolean }>(),
  { size: '44px', iconSize: '22px', tone: 'white' },
)

const { t } = useI18n()
const saved = computed(() => favorites.has(props.game))
const label = computed(() => t(saved.value ? 'favorites.remove' : 'favorites.add', { name: t(`game.${props.game}.name`) }))
</script>

<template>
  <button
    type="button"
    class="save"
    :class="{ 'save--hit': !!hit }"
    :aria-pressed="saved"
    :aria-label="label"
    :title="label"
    :style="{ width: hit ?? size, height: hit ?? size }"
    @click.stop.prevent="favorites.toggle(game)"
  >
    <span class="save-disc" :class="`save-disc--${tone}`" :style="{ width: size, height: size }">
      <img v-if="list" :src="saved ? icon.heartListFilled : icon.heartListOutline" alt="" draggable="false" :style="{ width: size, height: size }" />
      <img v-else :src="saved ? icon.heartFilled : icon.heartOutline" alt="" draggable="false" :style="{ width: iconSize, height: iconSize }" />
    </span>
  </button>
</template>

<style scoped>
.save {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: none;
  border-radius: 999px;
}
.save-disc {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  transition: transform 0.15s var(--at-ease), background-color 0.15s;
}
.save-disc--white {
  background: var(--at-color-surface-card);
}
.save-disc--control {
  background: var(--at-color-surface-control);
}
.save:hover .save-disc {
  transform: scale(1.06);
}
.save:active .save-disc {
  transform: scale(0.94);
}
.save img {
  display: block;
  max-width: none;
}
</style>
