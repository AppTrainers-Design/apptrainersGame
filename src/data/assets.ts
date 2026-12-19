/* Every static asset exported from the Figma file, imported once so Vite fingerprints them. */
import logo from '@/assets/figma/brand/apptrainers-logo.png'

import appIcons from '@/assets/figma/games/app-icons.jpg'
import backgrounds from '@/assets/figma/games/backgrounds.jpg'
import characters from '@/assets/figma/games/characters.png'
import mewCat from '@/assets/figma/games/mew-cat.png'
import posters from '@/assets/figma/games/posters.jpg'

import noResults from '@/assets/figma/illustrations/no-results.png'
import emptyFavorites from '@/assets/figma/illustrations/empty-favorites.png'

import accent from '@/assets/figma/art/accent.svg'
import arc1 from '@/assets/figma/art/arc-1.svg'
import arc2 from '@/assets/figma/art/arc-2.svg'
import arc3 from '@/assets/figma/art/arc-3.svg'
import homeStarLg from '@/assets/figma/art/home-star-lg.svg'
import homeStarMd from '@/assets/figma/art/home-star-md.svg'
import homeStarSm from '@/assets/figma/art/home-star-sm.svg'
import raysCard from '@/assets/figma/art/mew-rays-card.svg'
import raysHero from '@/assets/figma/art/mew-rays-hero.svg'
import raysHome from '@/assets/figma/art/mew-rays-home.svg'
import raysMobile from '@/assets/figma/art/mew-rays-mobile.svg'
import raysTablet from '@/assets/figma/art/mew-rays-tablet.svg'
import sparkle10 from '@/assets/figma/art/sparkle-10.svg'
import sparkle13 from '@/assets/figma/art/sparkle-13.svg'
import sparkle18 from '@/assets/figma/art/sparkle-18.svg'
import sparkle25 from '@/assets/figma/art/sparkle-25.svg'
import starLg from '@/assets/figma/art/star-lg.svg'
import starSm from '@/assets/figma/art/star-sm.svg'
import mobileStarLg from '@/assets/figma/art/mobile-star-lg.svg'
import mobileStarSm from '@/assets/figma/art/mobile-star-sm.svg'
import tabletStarLg from '@/assets/figma/art/tablet-star-lg.svg'
import tabletStarSm from '@/assets/figma/art/tablet-star-sm.svg'

import appleDark from '@/assets/figma/icons/apple-dark.svg'
import appleWhite from '@/assets/figma/icons/apple-white.svg'
import close from '@/assets/figma/icons/close.svg'
import exit from '@/assets/figma/icons/exit.svg'
import favoritesButton from '@/assets/figma/icons/favorites-button.svg'
import focus from '@/assets/figma/icons/focus.svg'
import fullscreen from '@/assets/figma/icons/fullscreen.svg'
import heartFilled from '@/assets/figma/icons/heart-filled.svg'
import heartOutline from '@/assets/figma/icons/heart-outline.svg'
import heartListFilled from '@/assets/figma/icons/heart-list-filled.svg'
import heartListOutline from '@/assets/figma/icons/heart-list-outline.svg'
import navAdventure from '@/assets/figma/icons/nav-adventure.svg'
import navArcade from '@/assets/figma/icons/nav-arcade.svg'
import navFamily from '@/assets/figma/icons/nav-family.svg'
import navFavorites from '@/assets/figma/icons/nav-favorites.svg'
import navGames from '@/assets/figma/icons/nav-games.svg'
import navHome from '@/assets/figma/icons/nav-home.svg'
import navTabletop from '@/assets/figma/icons/nav-tabletop.svg'
import navWords from '@/assets/figma/icons/nav-words.svg'
import mute from '@/assets/figma/icons/mute.svg'
import play from '@/assets/figma/icons/play.svg'
import restart from '@/assets/figma/icons/restart.svg'
import search from '@/assets/figma/icons/search.svg'
import share from '@/assets/figma/icons/share.svg'
import sound from '@/assets/figma/icons/sound.svg'

export const img = {
  logo,
  appIcons,
  backgrounds,
  characters,
  mewCat,
  posters,
  noResults,
  emptyFavorites,
}

export const art = {
  accent,
  arcs: [arc1, arc2, arc3],
  homeStarLg,
  homeStarMd,
  homeStarSm,
  raysCard,
  raysHero,
  raysHome,
  raysMobile,
  raysTablet,
  sparkle10,
  sparkle13,
  sparkle18,
  sparkle25,
  starLg,
  starSm,
  mobileStarLg,
  mobileStarSm,
  tabletStarLg,
  tabletStarSm,
}

export const icon = {
  appleDark,
  appleWhite,
  close,
  exit,
  favoritesButton,
  focus,
  fullscreen,
  heartFilled,
  heartOutline,
  heartListFilled,
  heartListOutline,
  mute,
  play,
  restart,
  search,
  share,
  sound,
  nav: {
    home: navHome,
    games: navGames,
    favorites: navFavorites,
    adventure: navAdventure,
    arcade: navArcade,
    family: navFamily,
    tabletop: navTabletop,
    words: navWords,
  },
}
