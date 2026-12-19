import { computed, onScopeDispose, ref } from 'vue'

/*
 * Layout tiers from the responsive spec (Design System → 30:30255):
 * mobile 320–767 (2 columns, nav on top), tablet 768–1279 (3 columns, nav on top),
 * desktop 1280+ (sidebar + 3 columns; the 1536 frame is the reference).
 */
export type Tier = 'mobile' | 'tablet' | 'desktop'

const TABLET = '(min-width: 768px)'
const DESKTOP = '(min-width: 1280px)'

const width = ref(typeof window === 'undefined' ? 1536 : window.innerWidth)
let listeners = 0
const update = () => (width.value = window.innerWidth)

export function useBreakpoint() {
  if (typeof window !== 'undefined') {
    if (listeners++ === 0) window.addEventListener('resize', update, { passive: true })
    onScopeDispose(() => {
      if (--listeners === 0) window.removeEventListener('resize', update)
    })
  }
  const tier = computed<Tier>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      void width.value
      if (window.matchMedia(DESKTOP).matches) return 'desktop'
      if (window.matchMedia(TABLET).matches) return 'tablet'
      return 'mobile'
    }
    return width.value >= 1280 ? 'desktop' : width.value >= 768 ? 'tablet' : 'mobile'
  })
  return {
    tier,
    isDesktop: computed(() => tier.value === 'desktop'),
    isTablet: computed(() => tier.value === 'tablet'),
    isMobile: computed(() => tier.value === 'mobile'),
  }
}
