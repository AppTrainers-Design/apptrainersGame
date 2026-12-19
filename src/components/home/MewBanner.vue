<script setup lang="ts">
import MewBackdrop from '@/components/ui/MewBackdrop.vue'
import Star from '@/components/ui/Star.vue'
import { useLocale } from '@/composables/useLocale'
import { storeUrl } from '@/data/games'
import { art, icon, img } from '@/data/assets'

/*
 * "Mew Fingers • اللعبة المميزة" (921×244, desktop home): the cat leaping out of the banner,
 * floating eyes and stars, the italic title and the yellow "حمّل اللعبة" button (App Store).
 * The banner opens the game page. Lengths are Figma pixels × var(--u) (page scale).
 */
const { t, to } = useLocale()

const EYES = [
  { x: 17, y: 53.72, s: 34.32, iris: [7.89, 6.18, 21.278], pupil: [11.67, 7.55, 14.071], light: [11.33, 7.55, 7.207] },
  { x: 356, y: -36.34, s: 45.76, iris: [10.52, 8.24, 28.371], pupil: [15.56, 10.07, 18.762], light: [15.1, 10.07, 9.61] },
  { x: 334, y: 193.55, s: 49.28, iris: [11.33, 8.87, 30.554], pupil: [16.76, 10.84, 20.205], light: [16.26, 10.84, 10.349] },
]
const u = (n: number) => `calc(${n} * var(--u))`
const dot = ([x, y, s]: number[]) => ({ left: u(x), top: u(y), width: u(s), height: u(s) })
</script>

<template>
  <article class="mew">
    <RouterLink :to="to.details('mew')" class="mew-link" aria-label="Mew Fingers">
      <MewBackdrop :rays="art.raysHome" :width="921" :height="244" />
    </RouterLink>
    <span class="mew-art" aria-hidden="true">
      <img class="mew-cat" :src="img.mewCat" alt="" draggable="false" />
      <span v-for="(eye, i) in EYES" :key="i" class="mew-eye" :style="{ left: u(eye.x), top: u(eye.y), width: u(eye.s), height: u(eye.s) }">
        <span class="mew-iris" :style="dot(eye.iris)" />
        <span class="mew-pupil" :style="dot(eye.pupil)" />
        <span class="mew-light" :style="dot(eye.light)" />
      </span>
      <Star :src="art.homeStarLg" :x="33" :y="152.01" :outer="81.461" :inner="67.2" :inset="[8.08, 5.04, 4.71, 5.04]" />
      <Star :src="art.homeStarMd" :x="387" :y="0.03" :outer="55.277" :inner="45.6" :inset="[7.37, 2.22, -0.22, 2.22]" />
      <Star :src="art.homeStarSm" :x="284" :y="200" :outer="31.033" :inner="25.6" :inset="[5.66, -4.64, -12.22, -4.64]" />
      <img class="mew-accent" :src="art.accent" alt="" draggable="false" />
    </span>
    <h2 class="mew-title at-latin" aria-hidden="true"><span>Mew</span><span>Fingers</span></h2>
    <p class="mew-sub">{{ t('home.featuredTagline') }}</p>
    <a class="mew-cta" :href="storeUrl('mew')" target="_blank" rel="noopener">
      <span class="mew-cta-text">{{ t('home.getGame') }}</span>
      <img class="mew-cta-apple" :src="icon.appleDark" alt="" draggable="false" />
    </a>
  </article>
</template>

<style scoped>
.mew {
  position: relative;
  height: calc(244 * var(--u));
  border-radius: calc(27 * var(--u));
  transition: transform 0.25s var(--at-ease);
}
.mew:hover {
  transform: translateY(calc(-3 * var(--u)));
}
.mew-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
}
.mew-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.mew-cat {
  position: absolute;
  left: calc(49 * var(--u));
  top: calc(-51 * var(--u));
  width: calc(373 * var(--u));
  height: calc(299 * var(--u));
  object-fit: contain;
  filter: drop-shadow(0 calc(4 * var(--u)) calc(10 * var(--u)) #140a383d);
}
.mew-eye,
.mew-iris,
.mew-pupil,
.mew-light {
  position: absolute;
  border-radius: 50%;
}
.mew-eye {
  background: linear-gradient(to bottom, #fff 0%, #fff 50%, #d8b9de 100%);
  filter: drop-shadow(0 calc(3.52 * var(--u)) calc(5.28 * var(--u)) #140a381a);
}
.mew-iris {
  background: #72b420;
}
.mew-pupil {
  background: #150d21;
}
.mew-light {
  background: #fff;
}
.mew-accent {
  position: absolute;
  left: calc(754 * var(--u));
  top: calc(18 * var(--u));
  width: calc(26 * var(--u));
  height: calc(26 * var(--u));
}
.mew-title {
  position: absolute;
  left: calc(466 * var(--u));
  top: 0;
  width: calc(410 * var(--u));
  margin: 0;
  pointer-events: none;
  color: #fff;
  font-style: italic;
  font-weight: 900;
  font-size: calc(66 * var(--u));
  letter-spacing: calc(-3 * var(--u));
  text-align: center;
  text-shadow: 0 calc(5 * var(--u)) calc(5 * var(--u)) #140a3873;
}
.mew-title span {
  position: absolute;
  inset-inline: 0;
  top: calc(8 * var(--u));
  line-height: calc(69 * var(--u));
}
.mew-title span + span {
  top: calc(58 * var(--u));
}
.mew-sub {
  position: absolute;
  left: calc(459 * var(--u));
  top: calc(129 * var(--u));
  width: calc(427 * var(--u));
  margin: 0;
  pointer-events: none;
  text-align: center;
  color: #fff;
  font-weight: 800;
  font-size: calc(19 * var(--u));
  line-height: calc(38 * var(--u));
}
.mew-cta {
  position: absolute;
  left: calc(573 * var(--u));
  top: calc(181 * var(--u));
  width: calc(200 * var(--u));
  height: calc(41.065 * var(--u));
  border: calc(0.76 * var(--u)) solid #fff585;
  border-radius: calc(21.293 * var(--u));
  background: linear-gradient(to bottom, #fff532 0%, #ffd000 50%, #ffb000 100%);
  filter: drop-shadow(0 calc(3.042 * var(--u)) calc(4.563 * var(--u)) #140a381a);
  transition: filter 0.15s, transform 0.15s var(--at-ease);
}
.mew-cta:hover {
  filter: drop-shadow(0 calc(3.042 * var(--u)) calc(4.563 * var(--u)) #140a381a) brightness(1.04);
  transform: translateY(calc(-1 * var(--u)));
}
.mew-cta-text {
  position: absolute;
  left: calc(14.45 * var(--u));
  top: calc(-1.52 * var(--u));
  width: calc(139.924 * var(--u));
  text-align: center;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(20.532 * var(--u));
  line-height: calc(39.544 * var(--u));
  white-space: nowrap;
}
.mew-cta-apple {
  position: absolute;
  left: calc(146.77 * var(--u));
  top: calc(6.85 * var(--u));
  width: calc(22.814 * var(--u));
  height: calc(22.814 * var(--u));
}
</style>
