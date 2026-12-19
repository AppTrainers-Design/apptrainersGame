/*
 * The five AppTrainers games and their categories, as laid out in the Figma file
 * "AppTrainers Games • Website UI". Sprite crops are the exact percentages Figma
 * exports for each image fill, so every artwork lines up with the design.
 */

export type GameId = 'mew' | 'mahjoob' | 'lala' | 'carrom' | 'animal'
export type CategoryId = 'arcade' | 'adventure' | 'family' | 'tabletop' | 'words'

/** Position of a sprite inside its box, in % of the box (Figma image-fill crop). */
export interface Crop {
  left: number
  top: number
  width: number
  height: number
}

export interface HeroLook {
  /** 111.8deg background gradient: start, 55% and end colours */
  from: string
  mid: string
  to: string
  /** the 90deg fade that hides the artwork behind the text: transparent until fadeStart%, mid colour at fadeMid% */
  fadeStart: number
  fadeMid: number
  /** width of the artwork panel at native size (hero 1178×256) */
  artWidth: number
  /** character sprite at native size, when the game has one */
  character?: { left: number; top: number; size: number }
  /** width of the category badge at native size */
  badgeWidth: number
}

export interface Game {
  id: GameId
  /** Latin game names are set in Nunito Black, Arabic ones in Cairo */
  latin: boolean
  category: CategoryId
  appStoreId: string
  /** brand colour behind the artwork (game colour token) */
  color: string
  /** dark colour under the mobile / tablet feature card */
  featureColor: string
  /** column in app-icons.jpg (5 icons side by side) */
  iconIndex: number
  /** crop of backgrounds.jpg (games with a scene background) */
  background?: Crop
  /** column in characters.png (3 transparent characters side by side) */
  characterIndex?: number
  hero: HeroLook
}

export interface Category {
  id: CategoryId
  game: GameId
  /** pastel pill background and text colour (search page) */
  pastel: string
  ink: string
}

const SCENE_TALL: Omit<Crop, 'left'> = { top: -5.59, width: 302.11, height: 111.73 }

export const games: Record<GameId, Game> = {
  mew: {
    id: 'mew',
    latin: true,
    category: 'arcade',
    appStoreId: '6839520184',
    color: '#5c13af',
    featureColor: '#510b90',
    iconIndex: 1,
    hero: {
      from: 'rgb(161, 40, 250)',
      mid: 'rgb(104, 17, 173)',
      to: 'rgb(48, 5, 102)',
      fadeStart: 33,
      fadeMid: 77.683,
      artWidth: 921,
      badgeWidth: 89,
    },
  },
  mahjoob: {
    id: 'mahjoob',
    latin: false,
    category: 'adventure',
    appStoreId: '1159711189',
    color: '#1162a8',
    featureColor: '#10417d',
    iconIndex: 3,
    background: { left: -201.71, ...SCENE_TALL },
    characterIndex: 2,
    hero: {
      from: 'rgb(85, 202, 250)',
      mid: 'rgb(17, 101, 187)',
      to: 'rgb(16, 47, 113)',
      fadeStart: 32,
      fadeMid: 51.537,
      artWidth: 613,
      character: { left: 105, top: -32.4, size: 291.6 },
      badgeWidth: 113,
    },
  },
  lala: {
    id: 'lala',
    latin: false,
    category: 'family',
    appStoreId: '6842463820',
    color: '#087681',
    featureColor: '#095c91',
    iconIndex: 0,
    background: { left: -112.34, top: -1.47, width: 324.68, height: 147.06 },
    characterIndex: 1,
    hero: {
      from: 'rgb(9, 205, 224)',
      mid: 'rgb(0, 124, 197)',
      to: 'rgb(39, 53, 151)',
      fadeStart: 22,
      fadeMid: 57.819,
      artWidth: 687,
      character: { left: 146, top: -33.2, size: 303.75 },
      badgeWidth: 86,
    },
  },
  carrom: {
    id: 'carrom',
    latin: true,
    category: 'tabletop',
    appStoreId: '1015295396',
    color: '#9b401b',
    featureColor: '#61251e',
    iconIndex: 4,
    background: { left: -0.3, ...SCENE_TALL },
    characterIndex: 0,
    hero: {
      from: 'rgb(238, 146, 40)',
      mid: 'rgb(159, 49, 18)',
      to: 'rgb(72, 22, 43)',
      fadeStart: 26,
      fadeMid: 51.113,
      artWidth: 608,
      character: { left: 122, top: -49.41, size: 318.33 },
      badgeWidth: 146,
    },
  },
  animal: {
    id: 'animal',
    latin: false,
    category: 'words',
    appStoreId: '6818767589',
    color: '#123594',
    featureColor: '#102f8a',
    iconIndex: 2,
    hero: {
      from: 'rgb(5, 130, 255)',
      mid: 'rgb(7, 75, 201)',
      to: 'rgb(10, 31, 107)',
      fadeStart: 39.7,
      fadeMid: 45.51,
      artWidth: 542,
      badgeWidth: 91,
    },
  },
}

/** Canonical order used across the site (all games grid, search suggestions, …). */
export const gameOrder: GameId[] = ['mew', 'mahjoob', 'lala', 'carrom', 'animal']

/** Logo + tiles of "اسم حيوان نبات" inside posters.jpg, as used on every card size. */
export const animalTiles: Crop = { left: -77.59, top: -132.56, width: 344.83, height: 232.56 }
/** The wide "اسم حيوان نبات" banner inside posters.jpg (home page). */
export const animalBanner: Crop = { left: -29.4, top: -148.12, width: 129.4, height: 257.32 }

export const categories: Record<CategoryId, Category> = {
  arcade: { id: 'arcade', game: 'mew', pastel: '#f1e8ff', ink: '#5c13af' },
  adventure: { id: 'adventure', game: 'mahjoob', pastel: '#e3f5ff', ink: '#1162a8' },
  family: { id: 'family', game: 'lala', pastel: '#dff9f6', ink: '#087681' },
  tabletop: { id: 'tabletop', game: 'carrom', pastel: '#fff1dc', ink: '#9b401b' },
  words: { id: 'words', game: 'animal', pastel: '#e9efff', ink: '#123594' },
}

/** Sidebar order (desktop). */
export const sidebarCategoryOrder: CategoryId[] = ['adventure', 'arcade', 'words', 'family', 'tabletop']
/** Pill order on search, mobile and tablet (first item sits on the right in RTL). */
export const pillCategoryOrder: CategoryId[] = ['arcade', 'adventure', 'family', 'tabletop', 'words']

export const developerUrl = 'https://apps.apple.com/jo/developer/app-trainers-company/id634622754'

export function storeUrl(game: Game | GameId): string {
  const g = typeof game === 'string' ? games[game] : game
  return `https://apps.apple.com/jo/app/id${g.appStoreId}`
}

export function isGameId(value: unknown): value is GameId {
  return typeof value === 'string' && value in games
}

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && value in categories
}

/**
 * "Games you may like": the games that follow `id` in the canonical order, wrapping around
 * (Mew → Mahjoob, Lala, Carrom; Lala → Carrom, Animal, Mew …), as every page of the design does.
 */
export function nextGames(id: GameId, count = 3): GameId[] {
  const start = gameOrder.indexOf(id)
  const out: GameId[] = []
  for (let i = 1; out.length < count && i < gameOrder.length; i++) {
    out.push(gameOrder[(start + i) % gameOrder.length])
  }
  return out
}

/** Every game except `id`, in canonical order (player recommendations). */
export function otherGames(id: GameId): GameId[] {
  return gameOrder.filter((g) => g !== id)
}
