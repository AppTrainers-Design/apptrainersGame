<script setup lang="ts">
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import MewBanner from '@/components/home/MewBanner.vue'
import LibraryCard from '@/components/home/LibraryCard.vue'
import TryPoster from '@/components/home/TryPoster.vue'
import AnimalBanner from '@/components/home/AnimalBanner.vue'
import HomeCard from '@/components/games/HomeCard.vue'
import GameCard from '@/components/games/GameCard.vue'
import GameFeature from '@/components/games/GameFeature.vue'
import SectionHead from '@/components/games/SectionHead.vue'
import CategoryPills from '@/components/games/CategoryPills.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { developerUrl, type GameId } from '@/data/games'

/*
 * 01 • الرئيسية. Desktop: Mew Fingers banner, "اكتشف ألعابنا" (three home cards), the
 * اسم حيوان نبات banner, and the library + poster column. Mobile/tablet: feature card,
 * cards, categories and the App Store pill.
 */
const { tier } = useBreakpoint()
const { t, to } = useLocale()

const desktopCards: GameId[] = ['mahjoob', 'lala', 'carrom']
const mobileCards: GameId[] = ['mahjoob', 'lala', 'carrom', 'animal']
const tabletCards: GameId[] = ['mahjoob', 'lala', 'carrom']
</script>

<template>
  <DesktopPage v-if="tier === 'desktop'" :native="1198" :head="61" bar="home" :lean="0.4737">
    <h1 class="at-sr-only">{{ t('meta.title') }}</h1>
    <div class="home">
      <div class="home-main">
        <MewBanner />
        <h2 class="home-title"><RouterLink :to="to.games()">{{ t('home.discover') }}</RouterLink></h2>
        <div class="home-cards">
          <HomeCard v-for="id in desktopCards" :key="id" :game="id" />
        </div>
        <AnimalBanner class="home-animal" />
      </div>
      <aside class="home-side">
        <LibraryCard />
        <TryPoster class="home-poster" />
      </aside>
    </div>
  </DesktopPage>

  <CompactPage v-else :variant="tier">
    <h1 class="at-sr-only">{{ t('meta.title') }}</h1>
    <GameFeature game="mew" context="browse" :variant="tier" />
    <SectionHead :title="t('home.discover')" :variant="tier" link />
    <div :class="tier === 'tablet' ? 'at-grid-tablet' : 'at-grid-mobile'">
      <GameCard v-for="id in tier === 'tablet' ? tabletCards : mobileCards" :key="id" :game="id" :variant="tier" />
    </div>
    <AnimalBanner v-if="tier === 'tablet'" />
    <CategoryPills :variant="tier" />
    <a class="at-store-pill" :href="developerUrl" target="_blank" rel="noopener">{{ t('home.allOnAppStore') }}</a>
  </CompactPage>
</template>

<style scoped>
.home {
  display: grid;
  grid-template-columns: calc(921 * var(--u)) calc(245 * var(--u));
  column-gap: calc(32 * var(--u));
  align-items: start;
}
.home-main {
  margin-top: calc(11 * var(--u));
}
.home-title {
  margin: calc(10 * var(--u)) 0 0;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(25 * var(--u));
  line-height: calc(54 * var(--u));
}
.home-title a:hover {
  color: var(--at-color-brand-primary);
}
.home-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: calc(28 * var(--u));
  margin-top: calc(28 * var(--u));
}
.home-animal {
  width: calc(916 * var(--u));
  margin-top: calc(30 * var(--u));
  margin-inline-start: auto;
}
.home-poster {
  margin-top: calc(23.886 * var(--u));
}
</style>
