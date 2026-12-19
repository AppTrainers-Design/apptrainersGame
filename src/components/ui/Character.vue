<script setup lang="ts">
import { computed } from 'vue'
import { games, type GameId } from '@/data/games'
import { img } from '@/data/assets'

/* A transparent game character from characters.png (three 500px squares in a row). */
const props = defineProps<{ game: GameId }>()
const left = computed(() => `${-(games[props.game].characterIndex ?? 0) * 100}%`)
</script>

<template>
  <span class="character" aria-hidden="true">
    <img :src="img.characters" alt="" draggable="false" :style="{ left }" />
  </span>
</template>

<style scoped>
.character {
  position: absolute;
  overflow: hidden;
  pointer-events: none;
}
.character img {
  position: absolute;
  top: 0;
  height: 100%;
  width: 300%;
  max-width: none;
}
</style>
