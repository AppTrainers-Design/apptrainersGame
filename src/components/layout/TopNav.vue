<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { useNavState, type TabKey } from './navState'
import { developerUrl } from '@/data/games'
import { img } from '@/data/assets'

/*
 * Mobile/Header (96 tall) and Tablet/Header (100 tall): logo, the App Store pill on the home
 * page or "رجوع" elsewhere, and the four tabs (الرئيسية · كل الألعاب · المفضلة · بحث).
 */
defineProps<{ variant: 'mobile' | 'tablet' }>()
const route = useRoute()
const { t, to } = useLocale()
const { tab, back } = useNavState()
const isHome = computed(() => route.name === 'home')

const tabs: { key: TabKey; label: string; to: () => object }[] = [
  { key: 'home', label: 'nav.home', to: to.home },
  { key: 'games', label: 'nav.games', to: to.games },
  { key: 'favorites', label: 'nav.favorites', to: to.favorites },
  { key: 'search', label: 'nav.search', to: () => to.search() },
]
</script>

<template>
  <header class="tnav" :class="`tnav--${variant}`">
    <div class="tnav-top">
      <RouterLink :to="to.home()" class="tnav-logo" :aria-label="t('nav.logo')">
        <img :src="img.logo" alt="" draggable="false" />
      </RouterLink>
      <a v-if="isHome" class="tnav-pill at-pill at-latin" :href="developerUrl" target="_blank" rel="noopener">{{ t('nav.appStore') }}</a>
      <button v-else type="button" class="tnav-pill at-pill" @click="back">{{ t('nav.back') }}</button>
    </div>
    <nav class="tnav-tabs" :aria-label="t('nav.main')">
      <RouterLink
        v-for="item in tabs"
        :key="item.key"
        :to="item.to()"
        class="tnav-tab"
        :class="[`tnav-tab--${item.key}`, { 'is-active': tab === item.key }]"
        :aria-current="tab === item.key ? 'page' : undefined"
      >
        {{ t(item.label) }}
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.tnav {
  position: relative;
  z-index: 20;
  background: var(--at-color-surface-card);
}
.tnav-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  margin-top: 3px;
}
.tnav-logo {
  display: block;
  height: 44px;
  border-radius: 6px;
}
.tnav-logo img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: contain;
}
.tnav-pill {
  height: 44px;
  border: 0;
  border-radius: 19px;
  background: var(--at-color-surface-control);
  color: var(--at-color-text-primary);
  font-weight: 800;
}
.tnav-pill.at-latin {
  font-weight: 800;
}
.tnav-tabs {
  display: flex;
  gap: 6px;
  margin-top: 1px;
}
.tnav-tab {
  flex: 1 1 0;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  border-radius: 20px;
  color: var(--at-color-text-primary);
  font-weight: 800;
  white-space: nowrap;
  transition: background-color 0.15s, color 0.15s;
}
.tnav-tab:hover {
  background: var(--at-color-surface-control);
}
.tnav-tab.is-active {
  background: var(--at-color-brand-primary);
  color: #fff;
}

/* mobile: 390 frame, 16px sides; بحث is a fixed 51px tab */
.tnav--mobile {
  height: 96px;
  padding-inline: 16px;
}
.tnav--mobile .tnav-logo {
  width: 130px;
}
.tnav--mobile .tnav-pill {
  width: 84px;
  font-size: 13px;
}
.tnav--mobile .tnav-tab {
  font-size: 13px;
}
.tnav--mobile .tnav-tab--search {
  flex: 0 0 51px;
}

/* tablet: 834 frame, 32px sides; four equal tabs */
.tnav--tablet {
  height: 100px;
  padding-inline: 32px;
}
.tnav--tablet .tnav-logo {
  width: 148px;
}
.tnav--tablet .tnav-pill {
  width: 92px;
  font-size: 14px;
}
.tnav--tablet .tnav-tabs {
  margin-top: 5px;
}
.tnav--tablet .tnav-tab {
  font-size: 15px;
}
@media (max-width: 359px) {
  .tnav--mobile .tnav-tab {
    font-size: 12px;
  }
  .tnav--mobile .tnav-tabs {
    gap: 4px;
  }
}
</style>
