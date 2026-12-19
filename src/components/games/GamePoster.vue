<script setup lang="ts">
import { computed } from 'vue'
import Crop from '@/components/ui/Crop.vue'
import Character from '@/components/ui/Character.vue'
import MewBackdrop from '@/components/ui/MewBackdrop.vue'
import Star from '@/components/ui/Star.vue'
import { animalTiles, games, type GameId } from '@/data/games'
import { art, img } from '@/data/assets'

/*
 * The artwork panel of a game card ("لوحة اللعبة • …") at its three sizes:
 * mobile card 161×85, tablet card 232.67×120, desktop card 325.7×179.32.
 * Geometry is in Figma pixels × var(--u) (1px on mobile/tablet, the card scale on desktop).
 * The background is clipped to the panel; characters may rise above it, as in the design.
 */
type Variant = 'mobile' | 'tablet' | 'desktop'
const props = defineProps<{ game: GameId; variant: Variant }>()

interface StarSpec {
  src: string
  x?: number
  cx?: number
  y: number
  outer: number
  inner: number
  inset: [number, number, number, number]
}
interface Geo {
  rays: { w: number; h: number }
  cat: { w: number; h: number; left?: number; top: number; shadow: string }
  stars: StarSpec[]
  character: { size: number; left?: number; top: number; topLala?: number }
}

const LG: [number, number, number, number] = [6.46, 4.52, 5.68, 4.52]
const SM: [number, number, number, number] = [5.9, 2.26, 1.73, 2.26]

const GEO: Record<Variant, Geo> = {
  mobile: {
    rays: { w: 416.52, h: 137.031 },
    cat: { w: 102.284, h: 82, top: 4, shadow: '0 1.095px 2.737px #140a383d' },
    stars: [
      { src: art.starLg, cx: -59.46, y: 57.08, outer: 26.709, inner: 22.033, inset: LG },
      { src: art.starSm, cx: 64.24, y: 13.57, outer: 18.124, inner: 14.951, inset: SM },
    ],
    character: { size: 82, top: 4 },
  },
  tablet: {
    rays: { w: 601.927, h: 198.028 },
    cat: { w: 145.942, h: 117, top: 4, shadow: '0 1.582px 3.956px #140a383d' },
    stars: [
      { src: art.starLg, cx: -85.92, y: 82.49, outer: 38.599, inner: 31.841, inset: LG },
      { src: art.starSm, cx: 92.83, y: 19.61, outer: 26.192, inner: 21.607, inset: SM },
    ],
    character: { size: 117, top: 4 },
  },
  desktop: {
    rays: { w: 842.617, h: 277.213 },
    cat: { w: 262.478, h: 210.426, left: 31.61, top: -28.36, shadow: '0 2.215px 5.538px #140a383d' },
    stars: [
      { src: art.starLg, x: 15.55, y: 115.47, outer: 54.033, inner: 44.574, inset: LG },
      { src: art.starSm, x: 274.47, y: 27.45, outer: 36.665, inner: 30.246, inset: SM },
    ],
    character: { size: 212.255, left: 56.72, top: -29.28, topLala: -23.79 },
  },
}

/** panel width / height in the design, per size */
const RATIO: Record<Variant, number> = { mobile: 161 / 85, tablet: 232.67 / 120, desktop: 325.702 / 179.319 }
const g = computed(() => games[props.game])
const geo = computed(() => GEO[props.variant])
const u = (n: number) => `calc(${n} * var(--u))`
const place = (w: number, h: number, top: number, left?: number) => ({
  width: u(w),
  height: u(h),
  top: u(top),
  left: left === undefined ? '50%' : u(left),
  transform: left === undefined ? 'translateX(-50%)' : undefined,
})
const charTop = computed(() => (props.game === 'lala' && geo.value.character.topLala !== undefined ? geo.value.character.topLala : geo.value.character.top))
</script>

<template>
  <span class="poster" :style="{ background: g.color }" aria-hidden="true">
    <template v-if="game === 'mew'">
      <MewBackdrop :rays="art.raysCard" :width="geo.rays.w" :height="geo.rays.h" />
      <img
        class="poster-cat"
        :src="img.mewCat"
        alt=""
        draggable="false"
        :style="{ ...place(geo.cat.w, geo.cat.h, geo.cat.top, geo.cat.left), filter: `drop-shadow(${geo.cat.shadow})` }"
      />
      <Star v-for="(s, i) in geo.stars" :key="i" v-bind="s" />
    </template>
    <template v-else-if="game === 'animal'">
      <span class="poster-clip"><Crop :src="img.posters" :crop="animalTiles" :ratio="RATIO[variant]" /></span>
    </template>
    <template v-else>
      <span class="poster-clip"><Crop :src="img.backgrounds" :crop="g.background!" :ratio="RATIO[variant]" /></span>
      <Character :game="game" :style="place(geo.character.size, geo.character.size, charTop, geo.character.left)" />
    </template>
  </span>
</template>

<style scoped>
.poster {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.poster-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
}
.poster-cat {
  position: absolute;
  max-width: none;
  object-fit: contain;
}
</style>
