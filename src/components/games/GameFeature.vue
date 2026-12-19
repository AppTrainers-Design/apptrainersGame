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
import { art, img } from '@/data/assets'

/*
 * Mobile/Feature (358×252: artwork on top, info below) and Tablet/Feature (770×200: artwork
 * 376 wide on the left, info on the right). Browse: heart + "تفاصيل اللعبة";
 * Details: heart + "تحميل" + "العب الآن". Width follows the page, height is fixed.
 */
const props = defineProps<{ game: GameId; context: 'browse' | 'details'; variant: 'mobile' | 'tablet' }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
const fade = computed(() => {
  const c = g.value.featureColor
  return `linear-gradient(${props.variant === 'mobile' ? 'to bottom' : 'to right'}, ${c}00 72%, ${c} 100%)`
})
const isTablet = computed(() => props.variant === 'tablet')
</script>

<template>
  <section class="feat" :class="`feat--${variant}`" :style="{ background: g.featureColor }" :aria-label="gameName(game)">
    <component :is="context === 'browse' ? 'RouterLink' : 'div'" :to="context === 'browse' ? to.details(game) : undefined" class="feat-art" tabindex="-1" aria-hidden="true">
      <span class="feat-panel" :style="{ background: g.color }">
        <template v-if="game === 'mew'">
          <MewBackdrop v-if="isTablet" :rays="art.raysTablet" :width="972.742" :height="320.022" />
          <MewBackdrop v-else :rays="art.raysMobile" :width="926.174" :height="304.702" />
          <img v-if="isTablet" class="feat-cat feat-cat--tablet" :src="img.mewCat" alt="" draggable="false" />
          <img v-else class="feat-cat feat-cat--mobile" :src="img.mewCat" alt="" draggable="false" />
          <template v-if="isTablet">
            <Star :src="art.tabletStarLg" :x="24" :y="100.57" :outer="47.276" :inner="39" :inset="[8.53, 5.18, 4.44, 5.18]" />
            <Star :src="art.tabletStarSm" :x="322" :y="7.23" :outer="33.942" :inner="28" :inset="[7.36, 2.22, -0.2, 2.22]" />
          </template>
          <template v-else>
            <Star :src="art.mobileStarLg" :x="32" :y="59.84" :outer="36.367" :inner="30" :inset="[10.55, 5.83, 3.23, 5.83]" />
            <span class="feat-star-right">
              <Star :src="art.mobileStarSm" :x="0" :y="8.68" :outer="26.669" :inner="22" :inset="[8.91, 2.17, -2.26, 2.17]" />
            </span>
          </template>
        </template>
        <span v-else-if="game === 'animal'" class="feat-tiles"><Crop :src="img.posters" :crop="animalTiles" /></span>
        <template v-else>
          <Crop :src="img.backgrounds" :crop="g.background!" :ratio="isTablet ? 376 / 200 : 358 / 122" />
          <Character :game="game" class="feat-char" />
        </template>
      </span>
      <span class="feat-fade" :style="{ backgroundImage: fade }" />
    </component>

    <div class="feat-info">
      <h2 class="feat-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</h2>
      <p class="feat-tagline">{{ t(`game.${game}.tagline`) }}</p>
      <div class="feat-actions">
        <template v-if="context === 'browse'">
          <RouterLink :to="to.details(game)" class="feat-btn feat-btn--play at-pill">{{ t('details.details') }}</RouterLink>
        </template>
        <template v-else>
          <RouterLink :to="to.play(game)" class="feat-btn feat-btn--play at-pill" @click="resetPlayer()">{{ t('details.playNow') }}</RouterLink>
          <a class="feat-btn feat-btn--store at-pill" :href="storeUrl(game)" target="_blank" rel="noopener">{{ t('details.download') }}</a>
        </template>
        <SaveButton :game="game" size="44px" icon-size="22px" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.feat {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  color: #fff;
}
.feat-art {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  display: block;
}
.feat-panel {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.feat-fade {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.feat-cat {
  position: absolute;
  top: 4px;
  max-width: none;
  object-fit: contain;
}
.feat-char {
  top: 4px;
}
.feat-info {
  position: absolute;
}
.feat-name,
.feat-tagline {
  margin: 0;
  text-align: start;
}
.feat-name {
  font-weight: 800;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.feat-name.at-latin {
  font-weight: 900;
}
.feat-tagline {
  font-weight: 600;
  display: flex;
  align-items: center;
}
.feat-actions {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
}
.feat-btn {
  flex: 1 1 0;
  min-width: 0;
  height: 44px;
  border-radius: 22px;
  color: var(--at-color-text-primary);
  font-weight: 800;
}
.feat-btn--play {
  background: var(--at-color-brand-play);
}
.feat-btn--store {
  background: #fff;
}

/* Mobile/Feature: 252 tall, artwork band 122 */
.feat--mobile {
  height: 252px;
}
.feat--mobile .feat-art {
  right: 0;
  height: 122px;
}
.feat--mobile .feat-panel {
  border-radius: 22.124px;
}
.feat-cat--mobile {
  left: 50%;
  width: 149.684px;
  height: 120px;
  transform: translateX(-50%);
  filter: drop-shadow(0 2.435px 6.087px #140a383d);
}
.feat-star-right {
  position: absolute;
  top: 0;
  right: 27.33px;
  width: 26.669px;
  height: 40px;
}
.feat--mobile .feat-char {
  left: 50%;
  width: 120px;
  height: 120px;
  transform: translateX(-50%);
}
.feat--mobile .feat-tiles {
  position: absolute;
  left: 50%;
  top: 0;
  width: 218px;
  height: 122px;
  transform: translateX(-50%);
  overflow: hidden;
  border-radius: 14px;
}
.feat--mobile .feat-info {
  left: 14px;
  right: 14px;
  top: 119px;
  height: 129px;
}
.feat--mobile .feat-name {
  font-size: 21px;
  line-height: 31px;
}
.feat--mobile .feat-tagline {
  height: 42px;
  font-size: 14px;
  line-height: 20px;
}
.feat--mobile .feat-actions {
  top: 78px;
}
.feat--mobile .feat-btn {
  font-size: 14px;
}

/* Tablet/Feature: 200 tall, artwork 376 wide */
.feat--tablet {
  height: 200px;
}
.feat--tablet .feat-art {
  width: 376px;
  height: 200px;
}
.feat--tablet .feat-panel {
  border-radius: 23.236px;
}
.feat-cat--tablet {
  left: 64.51px;
  width: 246.979px;
  height: 198px;
  filter: drop-shadow(0 2.557px 6.393px #140a383d);
}
.feat--tablet .feat-char {
  left: 89px;
  width: 198px;
  height: 198px;
}
.feat--tablet .feat-tiles {
  position: absolute;
  inset: 0;
}
.feat--tablet .feat-info {
  left: 386px;
  right: 22px;
  top: 18px;
  height: 164px;
}
.feat--tablet .feat-name {
  font-size: 25px;
  line-height: 40px;
}
.feat--tablet .feat-tagline {
  height: 48px;
  margin-top: 4px;
  font-size: 15px;
  line-height: 23px;
}
.feat--tablet .feat-actions {
  top: 113px;
}
.feat--tablet .feat-btn {
  font-size: 15px;
}
[dir='ltr'] .feat--tablet .feat-info {
  text-align: left;
}
</style>
