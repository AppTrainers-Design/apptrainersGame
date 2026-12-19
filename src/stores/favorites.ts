import { reactive, watch } from 'vue'
import { gameOrder, isGameId, type GameId } from '@/data/games'

/*
 * Favourites, bound to the heart on every card (Figma collection "AppTrainers • Favorites").
 * The prototype starts with Mew Fingers and ألعاب لالا saved; the choice is kept in localStorage.
 */
const KEY = 'apptrainers-games:favorites'
const DEFAULTS: GameId[] = ['mew', 'lala']

function load(): GameId[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) return [...DEFAULTS]
    const list = JSON.parse(raw)
    return Array.isArray(list) ? list.filter(isGameId) : [...DEFAULTS]
  } catch {
    return [...DEFAULTS]
  }
}

const state = reactive({ ids: load() as GameId[] })

watch(
  () => [...state.ids],
  (ids) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids))
    } catch {
      /* private mode: keep the session copy only */
    }
  },
)

export const favorites = {
  has: (id: GameId) => state.ids.includes(id),
  toggle(id: GameId) {
    const i = state.ids.indexOf(id)
    if (i >= 0) state.ids.splice(i, 1)
    else state.ids.push(id)
  },
  /** saved games in canonical order */
  list: () => gameOrder.filter((g) => state.ids.includes(g)),
  get count() {
    return state.ids.length
  },
}
