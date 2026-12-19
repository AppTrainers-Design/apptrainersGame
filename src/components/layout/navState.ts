import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { CategoryId } from '@/data/games'

/*
 * Which navigation item is current, per the prototype:
 * desktop sidebar — search and its results light "الرئيسية", details and the player light
 * "كل الألعاب", a category page lights that category;
 * mobile/tablet tabs — category, details and player light "كل الألعاب", search lights "بحث".
 */
export type SideKey = 'home' | 'games' | 'favorites' | CategoryId
export type TabKey = 'home' | 'games' | 'favorites' | 'search'

export function useNavState() {
  const route = useRoute()
  const router = useRouter()
  const side = computed<SideKey>(() => {
    switch (route.name) {
      case 'games':
      case 'details':
      case 'play':
        return 'games'
      case 'favorites':
        return 'favorites'
      case 'category':
        return route.params.category as CategoryId
      default:
        return 'home'
    }
  })
  const tab = computed<TabKey>(() => {
    switch (route.name) {
      case 'games':
      case 'details':
      case 'play':
      case 'category':
        return 'games'
      case 'favorites':
        return 'favorites'
      case 'search':
        return 'search'
      default:
        return 'home'
    }
  })
  /** "رجوع": previous page when there is one in this tab, otherwise the home page */
  function back() {
    const state = window.history.state as { back?: string | null } | null
    if (state?.back) router.back()
    else router.push({ name: 'home', params: { locale: route.params.locale || 'ar' } })
  }
  return { side, tab, back }
}
