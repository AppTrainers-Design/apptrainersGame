import { reactive } from 'vue'

/*
 * Player state (Figma collection "مشغّل الألعاب"): focus, full screen, mute and the two dialogs.
 * "العب الآن" resets every flag before opening the player.
 */
export const player = reactive({
  focus: false,
  fullscreen: false,
  muted: false,
  dialog: null as null | 'restart' | 'share',
  /** bumps when the game restarts so the stage remounts */
  round: 0,
})

export function resetPlayer() {
  player.focus = false
  player.fullscreen = false
  player.muted = false
  player.dialog = null
}
