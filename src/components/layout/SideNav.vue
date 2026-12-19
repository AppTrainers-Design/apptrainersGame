<script setup lang="ts">
import MaskIcon from '@/components/ui/MaskIcon.vue'
import LanguageSwitch from './LanguageSwitch.vue'
import { useLocale } from '@/composables/useLocale'
import { useNavState, type SideKey } from './navState'
import { sidebarCategoryOrder } from '@/data/games'
import { icon, img } from '@/data/assets'

/* Navigation/Sidebar (224 wide, desktop): logo, the three main pages, then the five categories. */
const { t, to } = useLocale()
const { side } = useNavState()

const main = [
  { key: 'home' as SideKey, label: 'nav.home', icon: icon.nav.home, to: to.home },
  { key: 'games' as SideKey, label: 'nav.games', icon: icon.nav.games, to: to.games },
  { key: 'favorites' as SideKey, label: 'nav.favorites', icon: icon.nav.favorites, to: to.favorites },
]
</script>

<template>
  <aside class="side">
    <div class="side-inner">
      <RouterLink :to="to.home()" class="side-logo" :aria-label="t('nav.logo')">
        <img :src="img.logo" alt="" draggable="false" />
      </RouterLink>
      <nav :aria-label="t('nav.main')">
        <ul class="side-list">
          <li v-for="item in main" :key="item.key">
            <RouterLink :to="item.to()" class="side-item" :class="{ 'is-active': side === item.key }" :aria-current="side === item.key ? 'page' : undefined">
              <MaskIcon :src="item.icon" size="20px" />
              <span>{{ t(item.label) }}</span>
            </RouterLink>
          </li>
        </ul>
        <hr class="side-rule" />
        <h2 class="side-heading">{{ t('nav.categories') }}</h2>
        <ul class="side-list side-list--cats">
          <li v-for="cat in sidebarCategoryOrder" :key="cat">
            <RouterLink :to="to.category(cat)" class="side-item" :class="{ 'is-active': side === cat }" :aria-current="side === cat ? 'page' : undefined">
              <MaskIcon :src="icon.nav[cat]" size="20px" />
              <span>{{ t(`categories.${cat}`) }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>
      <LanguageSwitch class="side-lang" />
    </div>
  </aside>
</template>

<style scoped>
.side {
  position: relative;
  background: var(--at-color-surface-card);
}
.side-inner {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 30px 14px 24px;
}
.side-logo {
  display: block;
  align-self: center;
  width: 156px;
  height: 41px;
  border-radius: 6px;
}
.side-logo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.side-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 37px 0 0;
  padding: 0;
  list-style: none;
}
.side-list--cats {
  margin-top: 18px;
}
.side-item {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 44px;
  padding-inline: 13px 9px;
  border-radius: 13px;
  color: var(--at-color-text-primary);
  font-weight: 700;
  font-size: 15px;
  line-height: 26px;
  transition: background-color 0.15s, color 0.15s;
}
.side-item:hover {
  background: var(--at-color-surface-control);
}
.side-item.is-active {
  background: var(--at-color-brand-primary);
  color: #fff;
  font-weight: 800;
}
.side-rule {
  width: 174px;
  height: 1px;
  margin: 24px auto 0;
  border: 0;
  background: var(--at-color-border-default);
}
.side-heading {
  margin: 12px 0 0;
  padding-inline: 14px;
  color: var(--at-color-text-heading-muted);
  font-weight: 800;
  font-size: 17px;
  line-height: 38px;
}
.side-lang {
  margin-top: auto;
  align-self: center;
}
</style>
