<script setup lang="ts">
import { computed } from 'vue'
import { games, type GameId } from '@/data/games'
import { img } from '@/data/assets'

/* The App Store icon of a game, cut from app-icons.jpg (five 128px icons in a row). */
const props = defineProps<{ game: GameId }>()
const left = computed(() => `${-games[props.game].iconIndex * 100}%`)
</script>

<template>
  <span class="app-icon" aria-hidden="true">
    <img :src="img.appIcons" alt="" draggable="false" :style="{ left }" />
  </span>
</template>

<style scoped>
.app-icon {
  position: relative;
  display: block;
  flex: none;
  overflow: hidden;
}
.app-icon img {
  position: absolute;
  top: 0;
  height: 100%;
  width: 500%;
  max-width: none;
}
</style>
