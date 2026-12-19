<script setup lang="ts">
import { computed } from 'vue'
import GamePoster from './GamePoster.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { games, storeUrl, type GameId } from '@/data/games'

/*
 * Desktop game card (Figma 344×294.6, "كل الألعاب" grid): artwork, heart, App Store icon,
 * name, category and the "تحميل" pill. The card scales as one piece with its grid column.
 */
const props = defineProps<{ game: GameId }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
</script>

<template>
  <div class="at-cq">
    <article class="dcard">
      <RouterLink :to="to.details(game)" class="dcard-link">
        <span class="dcard-art"><GamePoster :game="game" variant="desktop" /></span>
        <AppIcon :game="game" class="dcard-icon" />
        <span class="dcard-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</span>
        <span class="dcard-cat">{{ t(`categories.${g.category}`) }}</span>
      </RouterLink>
      <SaveButton
        class="dcard-save"
        :game="game"
        size="calc(40.255 * var(--u))"
        icon-size="calc(20.128 * var(--u))"
      />
      <a class="dcard-get at-pill" :href="storeUrl(game)" target="_blank" rel="noopener">{{ t('details.download') }}</a>
    </article>
  </div>
</template>

<style scoped>
.dcard {
  --u: calc(100cqw / 344);
  position: relative;
  height: calc(294.596 * var(--u));
  background: var(--at-color-surface-card);
  border-radius: calc(20.128 * var(--u));
  filter: drop-shadow(0 calc(4.574 * var(--u)) calc(6.404 * var(--u)) #1c0f3b14);
  transition: transform 0.2s var(--at-ease);
}
.dcard:hover {
  transform: translateY(calc(-3 * var(--u)));
}
.dcard-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
}
.dcard-art {
  position: absolute;
  left: calc(9.15 * var(--u));
  top: calc(9.15 * var(--u));
  width: calc(325.702 * var(--u));
  height: calc(179.319 * var(--u));
  border-radius: calc(20.128 * var(--u));
}
.dcard-icon {
  position: absolute !important;
  inset-inline-start: calc(17.386 * var(--u));
  top: calc(208.6 * var(--u));
  width: calc(53.064 * var(--u));
  height: calc(53.064 * var(--u));
  border-radius: calc(11.939 * var(--u));
}
.dcard-name,
.dcard-cat {
  position: absolute;
  inset-inline-start: calc(82.34 * var(--u));
  text-align: start;
  white-space: nowrap;
}
.dcard-name {
  top: calc(200.36 * var(--u));
  font-size: calc(19.213 * var(--u));
  line-height: calc(40.255 * var(--u));
  font-weight: 900;
  color: var(--at-color-text-primary);
}
.dcard-cat {
  top: calc(240.62 * var(--u));
  font-size: calc(14.638 * var(--u));
  line-height: calc(27.447 * var(--u));
  font-weight: 700;
  color: var(--at-color-text-secondary);
}
.dcard-save {
  position: absolute;
  left: calc(16.47 * var(--u));
  top: calc(16.47 * var(--u));
}
.dcard-get {
  position: absolute;
  inset-inline-end: calc(13.72 * var(--u));
  top: calc(219.57 * var(--u));
  width: calc(74.106 * var(--u));
  height: calc(36.596 * var(--u));
  border-radius: calc(18.298 * var(--u));
  background: var(--at-color-surface-brand-subtle);
  color: var(--at-color-text-action);
  font-size: calc(15.553 * var(--u));
  font-weight: 700;
}
</style>
