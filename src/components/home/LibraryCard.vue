<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { gameOrder, games } from '@/data/games'

/*
 * "مكتبة الألعاب" (245×353.1, desktop home): the five games with their App Store icon and
 * heart, in a bordered list. Rows open the game page. Figma pixels × var(--u) (page scale).
 */
const { t, to, gameName } = useLocale()
</script>

<template>
  <section class="lib">
    <h2 class="lib-title">{{ t('home.library') }}</h2>
    <ul class="lib-list">
      <li v-for="(id, i) in gameOrder" :key="id" class="lib-row" :style="{ top: `calc(${2.62 + i * 56.67} * var(--u))` }">
        <RouterLink :to="to.details(id)" class="lib-link">
          <AppIcon :game="id" class="lib-icon" />
          <span class="lib-name" :class="{ 'at-latin': games[id].latin, 'lib-name--long': id === 'animal' }">{{ gameName(id) }}</span>
        </RouterLink>
        <SaveButton class="lib-save" :game="id" list tone="none" size="calc(38.363 * var(--u))" />
        <span v-if="i < gameOrder.length - 1" class="lib-rule" aria-hidden="true" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.lib {
  position: relative;
  height: calc(353.114 * var(--u));
  background: var(--at-color-surface-card);
  border-radius: calc(21.797 * var(--u));
  filter: drop-shadow(0 calc(3.488 * var(--u)) calc(5.231 * var(--u)) #140a381a);
}
.lib-title {
  position: absolute;
  inset-inline-start: calc(22.67 * var(--u));
  top: calc(4.36 * var(--u));
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(22.669 * var(--u));
  line-height: calc(42.722 * var(--u));
}
.lib-list {
  position: absolute;
  left: calc(8.72 * var(--u));
  top: calc(56.67 * var(--u));
  width: calc(226.69 * var(--u));
  height: calc(287.722 * var(--u));
  margin: 0;
  padding: 0;
  list-style: none;
  border: calc(0.872 * var(--u)) solid #eeeef3;
  border-radius: calc(17.438 * var(--u));
}
.lib-row {
  position: absolute;
  left: calc(-1.74 * var(--u));
  width: calc(226.69 * var(--u));
  height: calc(55.801 * var(--u));
}
.lib-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: calc(12.206 * var(--u));
  transition: background-color 0.15s;
}
.lib-link:hover {
  background: var(--at-color-surface-canvas);
}
.lib-icon {
  position: absolute !important;
  inset-inline-start: calc(9.59 * var(--u));
  top: calc(2.62 * var(--u));
  width: calc(49.698 * var(--u));
  height: calc(49.698 * var(--u));
  border-radius: calc(12.206 * var(--u));
}
.lib-name {
  position: absolute;
  inset-inline-start: calc(70.62 * var(--u));
  inset-inline-end: calc(50 * var(--u));
  top: calc(6.97 * var(--u));
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--at-color-text-primary);
  font-weight: 800;
  font-size: calc(14.822 * var(--u));
  line-height: calc(40.979 * var(--u));
}
.lib-name.at-latin {
  font-weight: 900;
}
.lib-name--long {
  font-size: calc(13.95 * var(--u));
}
.lib-save {
  position: absolute !important;
  inset-inline-end: calc(6.98 * var(--u));
  top: calc(8.72 * var(--u));
}
.lib-rule {
  position: absolute;
  inset-inline-end: calc(14.82 * var(--u));
  top: calc(55.8 * var(--u));
  width: calc(144.733 * var(--u));
  height: max(1px, calc(0.872 * var(--u)));
  background: #ebebf2;
  pointer-events: none;
}
</style>
