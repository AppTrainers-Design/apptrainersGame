<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { games, storeUrl, type GameId } from '@/data/games'

/*
 * A game in a list: App Store icon, name, category, heart.
 * mobile 68 / tablet 72 tall (bordered, favourites · search · player suggestions);
 * desktop 95.4 tall (favourites and search suggestions) adds the "حمّل اللعبة" pill.
 * Desktop lengths use the page scale var(--u).
 */
const props = defineProps<{ game: GameId; variant: 'mobile' | 'tablet' | 'desktop'; shadow?: boolean }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
</script>

<template>
  <article class="grow" :class="[`grow--${variant}`, { 'grow--shadow': shadow }]">
    <RouterLink :to="to.details(game)" class="grow-link">
      <AppIcon :game="game" class="grow-icon" />
      <span class="grow-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</span>
      <span class="grow-cat">{{ t(`categories.${g.category}`) }}</span>
    </RouterLink>
    <SaveButton
      v-if="variant === 'desktop'"
      class="grow-save"
      :game="game"
      size="calc(40.348 * var(--u))"
      icon-size="calc(20.174 * var(--u))"
    />
    <SaveButton v-else class="grow-save" :game="game" size="44px" icon-size="22px" />
    <a v-if="variant === 'desktop'" class="grow-get at-pill" :href="storeUrl(game)" target="_blank" rel="noopener">{{ t('home.getGame') }}</a>
  </article>
</template>

<style scoped>
.grow {
  position: relative;
  background: var(--at-color-surface-card);
}
.grow-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
}
.grow-icon {
  position: absolute !important;
}
.grow-name,
.grow-cat {
  position: absolute;
  text-align: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.grow-name {
  color: var(--at-color-text-primary);
  font-weight: 800;
}
.grow-name.at-latin {
  font-weight: 900;
}
.grow-cat {
  color: var(--at-color-text-secondary);
  font-weight: 600;
}
.grow-save {
  position: absolute;
}

/* mobile & tablet */
.grow--mobile,
.grow--tablet {
  border: 1px solid var(--at-color-border-card);
  border-radius: 18px;
  transition: border-color 0.15s;
}
.grow--mobile:hover,
.grow--tablet:hover {
  border-color: #d9d9e6;
}
.grow--mobile {
  height: 68px;
}
.grow--tablet {
  height: 72px;
}
.grow--mobile .grow-icon,
.grow--tablet .grow-icon {
  inset-inline-start: 12px;
  top: 50%;
  width: 46px;
  height: 46px;
  margin-top: -23px;
  border-radius: 13.05px;
}
.grow--mobile .grow-name,
.grow--tablet .grow-name,
.grow--mobile .grow-cat,
.grow--tablet .grow-cat {
  inset-inline: 68px 66px;
}
.grow--mobile .grow-name,
.grow--tablet .grow-name {
  top: calc(50% - 25.5px);
  font-size: 15px;
  line-height: 24px;
}
.grow--tablet .grow-name {
  font-size: 16px;
}
.grow--mobile .grow-cat,
.grow--tablet .grow-cat {
  top: calc(50% + 5px);
  font-size: 13px;
  line-height: 20px;
}
.grow--mobile .grow-save,
.grow--tablet .grow-save {
  inset-inline-end: 12px;
  top: 50%;
  margin-top: -22px;
}

/* desktop (Figma 734.5 × 95.37 in favourites, 680.4 × 95.37 in search) */
.grow--desktop {
  height: calc(95.368 * var(--u));
  border-radius: calc(20.174 * var(--u));
}
.grow--shadow {
  filter: drop-shadow(0 calc(4.585 * var(--u)) calc(6.419 * var(--u)) #1c0f3b14);
}
.grow--desktop .grow-icon {
  inset-inline-start: calc(14.67 * var(--u));
  top: calc(14.67 * var(--u));
  width: calc(66.024 * var(--u));
  height: calc(66.024 * var(--u));
  border-radius: calc(14.855 * var(--u));
}
.grow--desktop .grow-name,
.grow--desktop .grow-cat {
  inset-inline: calc(99.04 * var(--u)) calc(200 * var(--u));
}
.grow--desktop .grow-name {
  top: calc(9.17 * var(--u));
  font-size: calc(20.174 * var(--u));
  line-height: calc(40.348 * var(--u));
  font-weight: 900;
}
.grow--desktop .grow-cat {
  top: calc(48.6 * var(--u));
  font-size: calc(14.672 * var(--u));
  line-height: calc(31.178 * var(--u));
  font-weight: 700;
}
.grow--desktop .grow-save {
  inset-inline-end: calc(144.89 * var(--u));
  top: calc(27.51 * var(--u));
}
.grow-get {
  position: absolute;
  inset-inline-end: calc(17.42 * var(--u));
  top: calc(27.51 * var(--u));
  width: calc(115.542 * var(--u));
  height: calc(40.348 * var(--u));
  border-radius: calc(20.174 * var(--u));
  background: var(--at-color-surface-favorite);
  color: var(--at-color-text-favorite);
  font-size: calc(15.589 * var(--u));
  font-weight: 700;
}
</style>
