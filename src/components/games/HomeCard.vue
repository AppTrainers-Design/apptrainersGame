<script setup lang="ts">
import { computed } from 'vue'
import Crop from '@/components/ui/Crop.vue'
import Character from '@/components/ui/Character.vue'
import { useLocale } from '@/composables/useLocale'
import { games, storeUrl, type GameId } from '@/data/games'
import { img } from '@/data/assets'

/*
 * Games/Home card (288×252) under "اكتشف ألعابنا": scene, character rising above the card,
 * white title tab and the red "حمّل اللعبة" button (App Store). The card opens the details.
 */
const props = defineProps<{ game: GameId }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
const charTop = computed(() => (props.game === 'carrom' ? -30 : -19))
</script>

<template>
  <div class="at-cq">
    <article class="hcard">
      <RouterLink :to="to.details(game)" class="hcard-link" :aria-label="gameName(game)">
        <span class="hcard-scene"><Crop :src="img.backgrounds" :crop="g.background!" /></span>
        <Character :game="game" class="hcard-char" :style="{ top: `calc(${charTop} * var(--u))` }" />
        <span class="hcard-tab" />
        <span class="hcard-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</span>
      </RouterLink>
      <a class="hcard-get at-pill" :href="storeUrl(game)" target="_blank" rel="noopener">{{ t('home.getGame') }}</a>
    </article>
  </div>
</template>

<style scoped>
.hcard {
  --u: calc(100cqw / 288);
  position: relative;
  height: calc(252 * var(--u));
  background: var(--at-color-surface-card);
  border-radius: calc(26 * var(--u));
  filter: drop-shadow(0 calc(4 * var(--u)) calc(6 * var(--u)) #140a381a);
  transition: transform 0.2s var(--at-ease);
}
.hcard:hover {
  transform: translateY(calc(-3 * var(--u)));
}
.hcard-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
}
.hcard-scene {
  position: absolute;
  left: calc(9 * var(--u));
  top: calc(8 * var(--u));
  width: calc(270 * var(--u));
  height: calc(157 * var(--u));
  overflow: hidden;
  border-radius: calc(24 * var(--u));
}
.hcard-char {
  left: calc(54 * var(--u));
  width: calc(180 * var(--u));
  height: calc(180 * var(--u));
}
.hcard-tab {
  position: absolute;
  left: calc(9 * var(--u));
  top: calc(156 * var(--u));
  width: calc(270 * var(--u));
  height: calc(75 * var(--u));
  background: var(--at-color-surface-card);
  border-radius: calc(27 * var(--u)) calc(27 * var(--u)) 0 0;
}
.hcard-name {
  position: absolute;
  left: calc(6 * var(--u));
  width: calc(276 * var(--u));
  top: calc(160 * var(--u));
  line-height: calc(36 * var(--u));
  text-align: center;
  font-size: calc(19 * var(--u));
  font-weight: 900;
  color: var(--at-color-text-primary);
}
.hcard-get {
  position: absolute;
  left: calc(76 * var(--u));
  top: calc(203 * var(--u));
  width: calc(136 * var(--u));
  height: calc(33.171 * var(--u));
  border-radius: calc(18.244 * var(--u));
  background: var(--at-color-brand-primary);
  color: #fff;
  font-size: calc(14.927 * var(--u));
  font-weight: 800;
}
</style>
