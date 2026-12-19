import { createRouter, createWebHashHistory } from 'vue-router'
import { setLocale, type Locale } from '@/i18n'
import { isCategoryId, isGameId } from '@/data/games'

export const router = createRouter({
  // Hash history: deep links never 404 on static hosting.
  history: createWebHashHistory(),
  scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? false : { top: 0 }),
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: () => import('@/pages/HomePage.vue') },
    { path: '/:locale(ar|en)/games', name: 'games', component: () => import('@/pages/GamesPage.vue') },
    { path: '/:locale(ar|en)/favorites', name: 'favorites', component: () => import('@/pages/FavoritesPage.vue') },
    { path: '/:locale(ar|en)/search', name: 'search', component: () => import('@/pages/SearchPage.vue') },
    {
      path: '/:locale(ar|en)/category/:category',
      name: 'category',
      component: () => import('@/pages/CategoryPage.vue'),
      beforeEnter: (to) => (isCategoryId(to.params.category) ? true : { name: 'games', params: { locale: to.params.locale } }),
    },
    {
      path: '/:locale(ar|en)/games/:game',
      name: 'details',
      component: () => import('@/pages/DetailsPage.vue'),
      beforeEnter: (to) => (isGameId(to.params.game) ? true : { name: 'games', params: { locale: to.params.locale } }),
    },
    {
      path: '/:locale(ar|en)/play/:game',
      name: 'play',
      component: () => import('@/pages/PlayerPage.vue'),
      beforeEnter: (to) => (isGameId(to.params.game) ? true : { name: 'games', params: { locale: to.params.locale } }),
    },
    { path: '/:locale(ar|en)/:rest(.*)*', redirect: (to) => `/${to.params.locale}` },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  setLocale(((to.params.locale as string) || 'ar') as Locale)
})
