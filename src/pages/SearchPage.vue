<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DesktopPage from '@/components/layout/DesktopPage.vue'
import CompactPage from '@/components/layout/CompactPage.vue'
import GameRow from '@/components/games/GameRow.vue'
import GameHero from '@/components/games/GameHero.vue'
import GameFeature from '@/components/games/GameFeature.vue'
import CategoryPills from '@/components/games/CategoryPills.vue'
import EmptyState from '@/components/games/EmptyState.vue'
import YouMayLike from '@/components/games/YouMayLike.vue'
import SearchField from '@/components/games/SearchField.vue'
import { useBreakpoint } from '@/composables/useBreakpoint'
import { useLocale } from '@/composables/useLocale'
import { categories, gameOrder, nextGames, pillCategoryOrder, type GameId } from '@/data/games'
import { searchGames } from '@/data/search'

/*
 * 04 • البحث / 05 • نتائج البحث / 06 • لا توجد نتائج, by the ?q= of the address:
 * empty → suggestions, categories and recent searches; matches → the game(s) and
 * "ألعاب قد تعجبك"; nothing → "ما لقينا لعبة باسم «…»" with three games to try.
 */
const route = useRoute()
const { tier } = useBreakpoint()
const { t, tm, rt, to } = useLocale()

const query = computed(() => String(route.query.q ?? '').trim())
const results = computed(() => searchGames(query.value))
const state = computed(() => (!query.value ? 'idle' : results.value.length ? 'results' : 'none'))
const recent = computed(() => (tm('search.recentItems') as unknown[]).map((s) => rt(s as never)))

const related = computed<GameId[]>(() => {
  if (state.value === 'none') return gameOrder.slice(0, 3)
  const first = results.value[0]
  return nextGames(first, gameOrder.length - 1)
    .filter((id) => !results.value.includes(id))
    .slice(0, 3)
})
const countLine = computed(() => t('search.results', { q: query.value, n: results.value.length }, results.value.length))
const countShort = computed(() => t('search.resultsShort', { n: results.value.length }, results.value.length))
</script>

<template>
  <!-- desktop -->
  <template v-if="tier === 'desktop'">
    <DesktopPage v-if="state === 'idle'" :head="202" :title="t('search.title')" :subtitle="t('search.subtitle')">
      <div class="sx">
        <section class="sx-card sx-card--shadow sx-suggest">
          <h2 class="sx-title sx-title--suggest">{{ t('search.suggested') }}</h2>
          <ul class="at-list sx-rows">
            <li v-for="id in gameOrder" :key="id"><GameRow :game="id" variant="desktop" /></li>
          </ul>
        </section>
        <div class="sx-side">
          <section class="sx-card sx-card--shadow sx-cats">
            <h2 class="sx-title">{{ t('search.byCategory') }}</h2>
            <ul class="at-list sx-pills">
              <li v-for="c in pillCategoryOrder" :key="c">
                <RouterLink :to="to.category(c)" class="sx-pill at-pill" :style="{ background: categories[c].pastel, color: categories[c].ink }">
                  {{ t(`categories.${c}`) }}
                </RouterLink>
              </li>
            </ul>
          </section>
          <section class="sx-card sx-recent">
            <h2 class="sx-title">{{ t('search.recent') }}</h2>
            <ul class="at-list sx-pills sx-pills--recent">
              <li v-for="item in recent" :key="item">
                <RouterLink :to="to.search(item)" class="sx-pill sx-pill--recent at-pill">{{ item }}</RouterLink>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </DesktopPage>

    <DesktopPage v-else-if="state === 'results'" :head="207" :title="t('search.resultsTitle')" :subtitle="countLine">
      <div class="sx-results">
        <GameHero v-for="id in results" :key="id" :game="id" context="browse" />
      </div>
      <YouMayLike v-if="related.length" class="sx-related" :games="related" variant="desktop" />
    </DesktopPage>

    <DesktopPage v-else :head="159" :title="t('search.resultsTitle')">
      <EmptyState kind="search" variant="desktop" :query="query" />
      <YouMayLike class="sx-related sx-related--none" :games="related" variant="desktop" />
    </DesktopPage>
  </template>

  <!-- mobile & tablet -->
  <CompactPage v-else :variant="tier">
    <h1 class="at-sr-only">{{ t(state === 'idle' ? 'search.title' : 'search.resultsTitle') }}</h1>
    <SearchField :variant="tier" />
    <template v-if="state === 'idle'">
      <div class="sc-chips">
        <RouterLink v-for="item in recent" :key="item" :to="to.search(item)" class="sc-chip at-pill">{{ item }}</RouterLink>
      </div>
      <CategoryPills :variant="tier" />
      <h2 class="sc-title" :class="`sc-title--${tier}`">{{ t('search.suggested') }}</h2>
      <ul class="at-list sc-rows" :class="`sc-rows--${tier}`">
        <li v-for="id in gameOrder" :key="id"><GameRow :game="id" :variant="tier" /></li>
      </ul>
    </template>
    <template v-else-if="state === 'results'">
      <h2 class="sc-title" :class="`sc-title--${tier}`" aria-live="polite">{{ countShort }}</h2>
      <GameFeature v-for="id in results" :key="id" :game="id" context="browse" :variant="tier" />
      <YouMayLike v-if="related.length" :games="related" :variant="tier" />
    </template>
    <template v-else>
      <EmptyState kind="search" :variant="tier" :query="query" />
      <YouMayLike :games="related" :variant="tier" />
    </template>
  </CompactPage>
</template>

<style scoped>
/* desktop: suggestions (709.8) beside the categories and recent searches (343.9) */
.sx {
  display: grid;
  grid-template-columns: calc(709.758 * var(--u)) calc(343.875 * var(--u));
  column-gap: calc(26.367 * var(--u));
  align-items: start;
}
.sx-card {
  position: relative;
  background: var(--at-color-surface-card);
  border-radius: calc(20.174 * var(--u));
}
.sx-card--shadow {
  filter: drop-shadow(0 calc(4.585 * var(--u)) calc(6.419 * var(--u)) #1c0f3b14);
}
.sx-title {
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(21.091 * var(--u));
}
.sx-suggest {
  min-height: calc(637.315 * var(--u));
  padding: calc(20.17 * var(--u)) calc(14.67 * var(--u)) calc(32 * var(--u));
}
.sx-title--suggest {
  padding-inline-start: calc(16.51 * var(--u));
  font-size: calc(22.008 * var(--u));
  line-height: calc(49.518 * var(--u));
}
.sx-rows {
  gap: calc(11 * var(--u));
  margin-top: calc(14.67 * var(--u));
}
.sx-side {
  display: flex;
  flex-direction: column;
  gap: calc(22.005 * var(--u));
}
.sx-cats {
  min-height: calc(380.555 * var(--u));
  padding: calc(14.67 * var(--u)) calc(25.67 * var(--u)) calc(28 * var(--u));
}
.sx-cats .sx-title {
  padding-inline-start: calc(2.76 * var(--u));
  line-height: calc(51.352 * var(--u));
}
.sx-pills {
  gap: calc(13.75 * var(--u));
  margin-top: calc(11.01 * var(--u));
}
.sx-pill {
  width: 100%;
  height: calc(44.016 * var(--u));
  border-radius: calc(22.008 * var(--u));
  font-weight: 700;
  font-size: calc(15.589 * var(--u));
}
.sx-recent {
  min-height: calc(234.752 * var(--u));
  padding: calc(14.67 * var(--u)) calc(25.67 * var(--u)) calc(28 * var(--u));
}
.sx-recent .sx-title {
  padding-inline-start: calc(1.85 * var(--u));
  line-height: calc(47.684 * var(--u));
}
.sx-pills--recent {
  gap: calc(20.17 * var(--u));
  margin-top: calc(17.43 * var(--u));
}
.sx-pill--recent {
  background: #f5f4fa;
  color: var(--at-color-text-primary);
}
.sx-pill--recent:hover {
  background: var(--at-color-border-subtle);
}
.sx-results {
  display: flex;
  flex-direction: column;
  gap: calc(24 * var(--u));
}
.sx-related {
  margin-top: calc(26.3 * var(--u));
}
.sx-related--none {
  margin-top: calc(15 * var(--u));
}

/* mobile & tablet */
.sc-chips {
  display: flex;
  gap: 12px;
}
.sc-chip {
  flex: 1 1 0;
  height: 44px;
  border-radius: 20px;
  background: var(--at-color-surface-brand-subtle);
  color: var(--at-color-text-action);
  font-weight: 800;
  font-size: 15px;
}
.sc-title {
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 800;
  font-size: 18px;
  line-height: 34px;
}
.sc-title--tablet {
  font-size: 22px;
}
.sc-rows {
  gap: 10px;
}
.sc-rows--tablet {
  gap: 16px;
}
</style>
