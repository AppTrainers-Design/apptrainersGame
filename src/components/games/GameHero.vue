<script setup lang="ts">
import { computed } from 'vue'
import Crop from '@/components/ui/Crop.vue'
import Character from '@/components/ui/Character.vue'
import MewBackdrop from '@/components/ui/MewBackdrop.vue'
import Star from '@/components/ui/Star.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { resetPlayer } from '@/stores/player'
import { animalTiles, games, storeUrl, type GameId } from '@/data/games'
import { art, icon, img } from '@/data/assets'

/*
 * Games/Hero (1178×256, scaled as one piece to its column — 1080 wide on inner pages).
 * Browse: heart + "تفاصيل اللعبة". Details: heart + "حمّل من App Store" + "العب الآن".
 */
const props = defineProps<{ game: GameId; context: 'browse' | 'details' }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
const h = computed(() => g.value.hero)

const backdrop = computed(() => `linear-gradient(111.81deg, ${h.value.from} 0%, ${h.value.mid} 55%, ${h.value.to} 100%)`)
const fade = computed(() => {
  const clear = h.value.from.replace('rgb(', 'rgba(').replace(')', ', 0)')
  return `linear-gradient(90deg, ${clear} 0%, ${clear} ${h.value.fadeStart}%, ${h.value.mid} ${h.value.fadeMid}%, ${h.value.to} 100%)`
})

const ARCS = [
  { w: 708, h: 746, x: -56, y: -245 },
  { w: 840, h: 854, x: -125, y: -303 },
  { w: 972, h: 962, x: -194, y: -361 },
]
const SPARKLES = [
  { src: art.sparkle18, s: 18, x: 81, y: 55.2 },
  { src: art.sparkle25, s: 25, x: 510, y: 48.8 },
  { src: art.sparkle13, s: 13, x: 593, y: 166.4 },
  { src: art.sparkle18, s: 18, x: 473, y: 212 },
  { src: art.sparkle10, s: 10, x: 644, y: 81.6 },
]
const u = (n: number) => `calc(${n} * var(--u))`
const box = (x: number, y: number, w: number, hh: number) => ({ left: u(x), top: u(y), width: u(w), height: u(hh) })
</script>

<template>
  <div class="at-cq">
    <section class="hero" :style="{ backgroundImage: backdrop }" :aria-label="gameName(game)">
      <div class="hero-scene" aria-hidden="true">
        <span class="hero-art" :style="{ width: u(h.artWidth) }">
          <MewBackdrop v-if="game === 'mew'" :rays="art.raysHero" :width="921" :height="256" />
          <Crop v-else-if="game === 'animal'" :src="img.posters" :crop="animalTiles" />
          <Crop v-else :src="img.backgrounds" :crop="g.background!" />
        </span>
        <span class="hero-fade" :style="{ backgroundImage: fade }" />
        <img v-for="(a, i) in ARCS" :key="`a${i}`" class="hero-deco" :src="art.arcs[i]" alt="" :style="box(a.x, a.y, a.w, a.h)" />
        <img v-for="(s, i) in SPARKLES" :key="`s${i}`" class="hero-deco" :src="s.src" alt="" :style="box(s.x, s.y, s.s, s.s)" />
      </div>

      <template v-if="game === 'mew'">
        <img class="hero-cat" :src="img.mewCat" alt="" draggable="false" :style="box(126, -32.4, 363.69, 291.6)" />
        <Star :src="art.starLg" :x="52" :y="181.21" :outer="59.059" :inner="48.72" :inset="[6.46, 4.52, 5.68, 4.52]" />
        <Star :src="art.starSm" :x="533" :y="30" :outer="40.076" :inner="33.06" :inset="[5.9, 2.26, 1.73, 2.26]" />
      </template>
      <Character
        v-else-if="h.character"
        :game="game"
        :style="box(h.character.left, h.character.top, h.character.size, h.character.size)"
      />

      <span class="hero-badge" :style="{ left: u(1124 - h.badgeWidth), width: u(h.badgeWidth) }">{{ t(`categories.${g.category}`) }}</span>
      <h2 class="hero-title" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</h2>
      <p class="hero-tagline">{{ t(`game.${game}.tagline`) }}</p>

      <template v-if="context === 'browse'">
        <SaveButton class="hero-save" :style="{ left: u(876) }" :game="game" size="calc(44 * var(--u))" icon-size="calc(22 * var(--u))" />
        <RouterLink :to="to.details(game)" class="hero-btn hero-btn--details at-pill">{{ t('details.details') }}</RouterLink>
      </template>
      <template v-else>
        <SaveButton class="hero-save" :style="{ left: u(694) }" :game="game" size="calc(44 * var(--u))" icon-size="calc(22 * var(--u))" />
        <a class="hero-btn hero-btn--store at-pill" :href="storeUrl(game)" target="_blank" rel="noopener">{{ t('details.getFromStore') }}</a>
        <RouterLink :to="to.play(game)" class="hero-btn hero-btn--play at-pill" @click="resetPlayer()">
          <span>{{ t('details.playNow') }}</span>
          <img :src="icon.play" alt="" class="hero-play-icon" />
        </RouterLink>
      </template>
    </section>
  </div>
</template>

<style scoped>
.hero {
  --u: calc(100cqw / 1178);
  position: relative;
  height: calc(256 * var(--u));
  border-radius: calc(30 * var(--u));
  color: #fff;
}
.hero-scene {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
}
.hero-art {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  overflow: hidden;
}
.hero-fade {
  position: absolute;
  inset: 0;
}
.hero-deco,
.hero-cat {
  position: absolute;
  max-width: none;
  pointer-events: none;
}
.hero-cat {
  object-fit: contain;
  filter: drop-shadow(0 calc(3.663 * var(--u)) calc(9.158 * var(--u)) #140a383d);
}
.hero-badge {
  position: absolute;
  top: calc(15 * var(--u));
  height: calc(35 * var(--u));
  line-height: calc(33 * var(--u));
  text-align: center;
  white-space: nowrap;
  background: var(--at-color-overlay-badge);
  border: 1px solid var(--at-color-overlay-badge-border);
  border-radius: calc(17.5 * var(--u));
  font-size: calc(16 * var(--u));
  font-weight: 800;
}
.hero-title,
.hero-tagline {
  position: absolute;
  right: calc(54 * var(--u));
  margin: 0;
  text-align: start;
  white-space: nowrap;
}
.hero-title {
  top: calc(46 * var(--u));
  width: calc(548 * var(--u));
  line-height: calc(70 * var(--u));
  font-size: calc(40 * var(--u));
  font-weight: 900;
  text-shadow: 0 calc(4 * var(--u)) calc(5 * var(--u)) #00001a2e;
}
.hero-tagline {
  top: calc(112 * var(--u));
  width: calc(570 * var(--u));
  line-height: calc(40 * var(--u));
  font-size: calc(17 * var(--u));
  font-weight: 600;
}
[dir='ltr'] .hero-title,
[dir='ltr'] .hero-tagline {
  text-align: right;
}
.hero-save {
  position: absolute;
  top: calc(176 * var(--u));
}
.hero-btn {
  position: absolute;
  top: calc(175 * var(--u));
  height: calc(46.32 * var(--u));
  border-radius: calc(23.16 * var(--u));
  font-weight: 800;
}
.hero-btn--details {
  left: calc(937 * var(--u));
  width: calc(187 * var(--u));
  background: linear-gradient(to right, #ffeb52, #ffce23);
  color: var(--at-color-text-on-play);
  font-size: calc(16.298 * var(--u));
  filter: drop-shadow(0 calc(4.289 * var(--u)) calc(3.86 * var(--u)) #1f050d29);
}
.hero-btn--store {
  left: calc(755 * var(--u));
  width: calc(187 * var(--u));
  background: #fff;
  color: var(--at-color-text-on-play);
  font-size: calc(16.298 * var(--u));
  filter: drop-shadow(0 calc(4.289 * var(--u)) calc(3.86 * var(--u)) #1f050d29);
}
.hero-btn--play {
  left: calc(958 * var(--u));
  width: calc(166 * var(--u));
  height: calc(46.21 * var(--u));
  background: var(--at-color-brand-play);
  color: var(--at-color-text-player);
  font-size: calc(17.11 * var(--u));
  justify-content: flex-start;
}
.hero-btn--play span {
  position: absolute;
  left: 0;
  width: calc(143.75 * var(--u));
  text-align: center;
}
.hero-play-icon {
  position: absolute;
  left: calc(120.65 * var(--u));
  top: calc(13.69 * var(--u));
  width: calc(15.4 * var(--u));
  height: calc(18.83 * var(--u));
}
</style>
