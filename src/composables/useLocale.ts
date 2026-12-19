import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import type { Locale } from '@/i18n'
import type { CategoryId, GameId } from '@/data/games'

/** Locale-aware route helpers, so links keep the current /ar or /en prefix. */
export function useLocale() {
  const route = useRoute()
  const { t, tm, rt } = useI18n()
  const locale = computed<Locale>(() => ((route.params.locale as string) || 'ar') as Locale)
  const to = {
    home: () => ({ name: 'home', params: { locale: locale.value } }),
    games: () => ({ name: 'games', params: { locale: locale.value } }),
    favorites: () => ({ name: 'favorites', params: { locale: locale.value } }),
    search: (q?: string) => ({ name: 'search', params: { locale: locale.value }, query: q ? { q } : {} }),
    category: (category: CategoryId) => ({ name: 'category', params: { locale: locale.value, category } }),
    details: (game: GameId) => ({ name: 'details', params: { locale: locale.value, game } }),
    play: (game: GameId) => ({ name: 'play', params: { locale: locale.value, game } }),
  }
  const gameName = (id: GameId) => t(`game.${id}.name`)
  const steps = (id: GameId) => (tm(`game.${id}.steps`) as unknown[]).map((s) => rt(s as never))
  return { locale, to, t, gameName, steps, tm, rt }
}
