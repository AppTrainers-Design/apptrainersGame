<script setup lang="ts">
import SideNav from '@/components/layout/SideNav.vue'
import TopNav from '@/components/layout/TopNav.vue'
import LanguageSwitch from '@/components/layout/LanguageSwitch.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'

/*
 * App shell: desktop (≥1280) has the 224px sidebar beside the page; tablet and mobile have the
 * header with the four tabs above it. Pages pick their own layout from the same tier.
 */
const { tier } = useBreakpoint()
const { t } = useLocale()

function skip() {
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}
</script>

<template>
  <a class="skip" href="#main" @click.prevent="skip">{{ t('meta.skip') }}</a>
  <div v-if="tier === 'desktop'" class="shell shell--desktop">
    <SideNav class="shell-side" />
    <main id="main" class="shell-main" tabindex="-1">
      <RouterView />
    </main>
  </div>
  <div v-else class="shell" :class="`shell--${tier}`">
    <TopNav :variant="tier" />
    <main id="main" class="shell-main" tabindex="-1">
      <RouterView />
    </main>
    <footer class="shell-foot">
      <LanguageSwitch />
    </footer>
  </div>
</template>

<style scoped>
.skip {
  position: fixed;
  inset-inline-start: 12px;
  top: -60px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--at-color-text-primary);
  color: #fff;
  font-weight: 800;
  transition: top 0.15s;
}
.skip:focus {
  top: 12px;
}
.shell {
  min-height: 100vh;
  min-height: 100dvh;
}
.shell--desktop {
  display: grid;
  grid-template-columns: var(--at-layout-sidebar, 224px) minmax(0, 1fr);
}
.shell--desktop .shell-side {
  grid-column: 1;
  grid-row: 1;
}
.shell--desktop .shell-main {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}
.shell--mobile,
.shell--tablet {
  display: flex;
  flex-direction: column;
}
.shell--mobile .shell-main,
.shell--tablet .shell-main {
  flex: 1;
}
.shell-main:focus {
  outline: none;
}
.shell-foot {
  display: flex;
  justify-content: center;
  padding: 8px 16px 24px;
}
</style>
