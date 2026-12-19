<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { useNavState } from './navState'
import { icon } from '@/data/assets'

/*
 * The desktop bar above every page: "البحث" field and the favourites button on the right,
 * "رجوع" on the left (inner pages). Home uses the smaller field (320×38.1) and no back button.
 * On the search page the field is live: typing updates the results; elsewhere Enter searches.
 * Lengths are Figma pixels × var(--u), the page scale.
 */
const props = defineProps<{ variant: 'home' | 'inner'; back?: boolean }>()
const route = useRoute()
const router = useRouter()
const { t, to } = useLocale()
const { back: goBack } = useNavState()

const onSearch = () => route.name === 'search'
const q = ref(onSearch() ? String(route.query.q ?? '') : '')
watch(
  () => [route.name, route.query.q],
  () => {
    if (onSearch()) q.value = String(route.query.q ?? '')
  },
)

function submit() {
  const value = q.value.trim()
  router.push(to.search(value || undefined))
}
function live() {
  if (!onSearch()) return
  const value = q.value.trim()
  router.replace(to.search(value || undefined))
}
void props
</script>

<template>
  <div class="dbar" :class="`dbar--${variant}`">
    <form class="dbar-search" :class="{ 'is-active': route.name === 'search' && !q }" role="search" @submit.prevent="submit">
      <label class="at-sr-only" for="dbar-q">{{ t('search.label') }}</label>
      <img class="dbar-search-icon" :src="icon.search" alt="" draggable="false" />
      <input id="dbar-q" v-model="q" class="dbar-input" type="search" :placeholder="t('search.placeholder')" autocomplete="off" enterkeyhint="search" @input="live" />
    </form>
    <RouterLink :to="to.favorites()" class="dbar-fav" :aria-label="t('nav.favorites')" :title="t('nav.favorites')">
      <img :src="icon.favoritesButton" alt="" draggable="false" />
    </RouterLink>
    <button v-if="back" type="button" class="dbar-back at-pill" @click="goBack">{{ t('nav.back') }}</button>
  </div>
</template>

<style scoped>
.dbar {
  display: flex;
  align-items: flex-start;
  gap: calc(12 * var(--u));
}
.dbar-search {
  position: relative;
  flex: none;
  background: var(--at-color-surface-card);
  border: calc(0.856 * var(--u)) solid transparent;
  transition: border-color 0.15s;
}
.dbar-search:focus-within,
.dbar-search.is-active {
  border-color: var(--at-color-brand-primary);
}
.dbar-search-icon {
  position: absolute;
  pointer-events: none;
}
.dbar-input {
  width: 100%;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--at-color-text-primary);
  font: inherit;
  font-weight: 700;
}
.dbar-input::placeholder {
  color: var(--at-color-text-search);
  opacity: 1;
}
.dbar-input::-webkit-search-cancel-button {
  display: none;
}
.dbar-search:focus-within {
  outline: none;
}
.dbar-fav {
  display: block;
  flex: none;
  width: calc(44 * var(--u));
  height: calc(44 * var(--u));
  border-radius: 999px;
  transition: transform 0.15s var(--at-ease);
}
.dbar-fav:hover {
  transform: scale(1.06);
}
.dbar-fav img {
  display: block;
  width: 100%;
  height: 100%;
}
.dbar-back {
  margin-inline-start: auto;
  width: calc(94 * var(--u));
  height: calc(43.385 * var(--u));
  border: 0;
  border-radius: calc(21.692 * var(--u));
  background: var(--at-color-surface-card);
  color: var(--at-color-text-primary);
  font-weight: 700;
  font-size: calc(15.365 * var(--u));
}

/* inner pages: field 345 × 42.8 */
.dbar--inner .dbar-search {
  width: calc(345 * var(--u));
  height: calc(42.804 * var(--u));
  border-radius: calc(19.69 * var(--u));
  filter: drop-shadow(0 calc(2.568 * var(--u)) calc(2.996 * var(--u)) #140a3824);
}
.dbar--inner .dbar-search-icon {
  inset-inline-start: calc(17.12 * var(--u));
  top: calc(11.13 * var(--u));
  width: calc(17.978 * var(--u));
  height: calc(17.978 * var(--u));
}
.dbar--inner .dbar-input {
  padding-inline: calc(50.5 * var(--u)) calc(16 * var(--u));
  font-size: calc(14.553 * var(--u));
}
.dbar--inner .dbar-fav {
  margin-top: calc(-0.6 * var(--u));
}

/* home: field 320 × 38.1. The cat of the banner below rises on the left in both languages,
   so in English the field keeps to the right as in Arabic. */
[dir='ltr'] .dbar--home {
  flex-direction: row-reverse;
}
.dbar--home .dbar-search {
  width: calc(320 * var(--u));
  height: calc(38.14 * var(--u));
  margin-top: calc(2.93 * var(--u));
  border-radius: calc(21.395 * var(--u));
  filter: drop-shadow(0 calc(2.791 * var(--u)) calc(3.256 * var(--u)) #140a3824);
}
.dbar--home .dbar-search-icon {
  inset-inline-start: calc(15.82 * var(--u));
  top: calc(8.44 * var(--u));
  width: calc(19.535 * var(--u));
  height: calc(19.535 * var(--u));
}
.dbar--home .dbar-input {
  padding-inline: calc(52.09 * var(--u)) calc(16 * var(--u));
  font-size: calc(15.814 * var(--u));
}
</style>
