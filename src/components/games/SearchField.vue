<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { icon } from '@/data/assets'

/* Mobile/Tablet search field (52 tall): results follow the text as it is typed. */
defineProps<{ variant: 'mobile' | 'tablet' }>()
const route = useRoute()
const router = useRouter()
const { t, to } = useLocale()
const q = ref(String(route.query.q ?? ''))
watch(
  () => route.query.q,
  (value) => {
    const next = String(value ?? '')
    if (next.trim() !== q.value.trim()) q.value = next
  },
)
function live() {
  const value = q.value.trim()
  router.replace(to.search(value || undefined))
}
function submit(e: Event) {
  live()
  ;((e.target as HTMLFormElement).querySelector('input') as HTMLInputElement | null)?.blur()
}
</script>

<template>
  <form class="sfield" :class="`sfield--${variant}`" role="search" @submit.prevent="submit">
    <label class="at-sr-only" for="sfield-q">{{ t('search.label') }}</label>
    <img class="sfield-icon" :src="icon.search" alt="" draggable="false" />
    <input id="sfield-q" v-model="q" class="sfield-input" type="search" :placeholder="t('search.placeholder')" autocomplete="off" enterkeyhint="search" @input="live" />
  </form>
</template>

<style scoped>
.sfield {
  position: relative;
  height: 52px;
  border: 1px solid var(--at-color-border-card);
  border-radius: 26px;
  background: var(--at-color-surface-card);
  transition: border-color 0.15s;
}
.sfield:focus-within {
  border-color: var(--at-color-brand-primary);
}
.sfield-icon {
  position: absolute;
  inset-inline-start: 15px;
  top: 14px;
  width: 22px;
  height: 22px;
  pointer-events: none;
}
.sfield-input {
  width: 100%;
  height: 100%;
  padding-inline: 56px 16px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--at-color-text-primary);
  font: inherit;
  font-weight: 800;
  font-size: 16px;
}
.sfield-input::placeholder {
  color: var(--at-color-text-secondary);
  opacity: 1;
}
.sfield-input::-webkit-search-cancel-button {
  display: none;
}
</style>
