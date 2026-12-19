<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlayerStage from './PlayerStage.vue'
import PlayerControls from './PlayerControls.vue'
import PlayerToolbar from './PlayerToolbar.vue'
import MaskIcon from '@/components/ui/MaskIcon.vue'
import { useLocale } from '@/composables/useLocale'
import { player } from '@/stores/player'
import { icon } from '@/data/assets'
import type { GameId } from '@/data/games'

/*
 * Focus mode (#0b0c14: the stage edge to edge, the controls under it) and full screen
 * (#070810: the stage alone, "إنهاء ملء الشاشة" in the corner). Full screen also asks the
 * browser for real full screen where it is allowed; Esc leaves either mode.
 */
const props = defineProps<{ game: GameId; compact: boolean }>()
const { t } = useLocale()
const root = ref<HTMLElement | null>(null)
const mode = computed(() => (player.fullscreen ? 'fullscreen' : player.focus ? 'focus' : null))

let native = false
async function enterNative() {
  const el = root.value
  if (!el || !el.requestFullscreen || document.fullscreenElement) return
  try {
    await el.requestFullscreen()
    native = true
  } catch {
    native = false
  }
}
function leaveNative() {
  if (native && document.fullscreenElement) document.exitFullscreen().catch(() => {})
  native = false
}
function onFullscreenChange() {
  if (!document.fullscreenElement && native) {
    native = false
    player.fullscreen = false
  }
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && !player.dialog) {
    player.focus = false
    player.fullscreen = false
  }
}

watch(
  mode,
  (value, old) => {
    document.documentElement.classList.toggle('at-lock', !!value)
    if (value) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
    if (value === 'fullscreen') requestAnimationFrame(enterNative)
    else if (old === 'fullscreen') leaveNative()
  },
  { flush: 'post' },
)
document.addEventListener('fullscreenchange', onFullscreenChange)
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('at-lock')
  leaveNative()
})
void props
</script>

<template>
  <Teleport to="body">
    <div v-if="mode" ref="root" class="ovl" :class="[`ovl--${mode}`, { 'ovl--compact': compact }]" role="dialog" aria-modal="true" :aria-label="t(mode === 'focus' ? 'player.focus' : 'player.fullscreen')">
      <button v-if="mode === 'fullscreen'" type="button" class="ovl-exit" @click="player.fullscreen = false">
        <MaskIcon :src="icon.exit" size="24px" />
        <span>{{ t('player.exitFullscreen') }}</span>
      </button>
      <div class="ovl-stage"><PlayerStage :game="game" /></div>
      <div v-if="mode === 'focus'" class="ovl-bar">
        <PlayerControls v-if="compact" variant="compact" />
        <PlayerToolbar v-else :game="game" />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ovl {
  --u: 1px;
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 38px 0;
}
.ovl--focus {
  background: #0b0c14;
}
.ovl--fullscreen {
  background: #070810;
  padding: 80px 0;
}
.ovl-stage,
.ovl-bar {
  width: min(100vw, calc((100dvh - 160px) * 16 / 9));
}
.ovl-bar {
  background: var(--at-color-surface-card);
}
.ovl-exit {
  position: absolute;
  inset-inline-end: 24px;
  top: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 194px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 15px;
  background: #272837;
  color: #fff;
  font-weight: 800;
  font-size: 16px;
  transition: background-color 0.15s;
}
.ovl-exit:hover {
  background: #33344a;
}

/* phones and tablets: stage, then the five controls on a white strip */
.ovl--compact {
  padding: 72px 0 24px;
}
.ovl--compact .ovl-stage,
.ovl--compact .ovl-bar {
  width: min(100vw, calc((100dvh - 164px) * 16 / 9));
}
.ovl--compact .ovl-bar {
  display: flex;
  justify-content: center;
  padding: 10px 12px;
}
.ovl--compact.ovl--fullscreen {
  padding: 72px 0;
}
.ovl--compact .ovl-exit {
  inset-inline-end: 16px;
  top: 12px;
}
</style>
