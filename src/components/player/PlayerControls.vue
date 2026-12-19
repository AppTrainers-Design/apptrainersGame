<script setup lang="ts">
import { computed } from 'vue'
import MaskIcon from '@/components/ui/MaskIcon.vue'
import { useLocale } from '@/composables/useLocale'
import { player } from '@/stores/player'
import { icon } from '@/data/assets'

/*
 * Player controls: full screen (red), focus mode, sound, restart and share.
 * desktop — Player/Toolbar row (focus button labelled, divider, Figma px × var(--u));
 * compact — mobile/tablet "شريط التحكّم" (five 48px buttons, 8 apart).
 * Order is RTL-first: full screen sits at the far left in Arabic.
 */
const props = defineProps<{ variant: 'desktop' | 'compact' }>()
const { t } = useLocale()
const desktop = computed(() => props.variant === 'desktop')

const focusLabel = computed(() => t(player.focus ? 'player.exitFocus' : 'player.focus'))
const soundLabel = computed(() => t(player.muted ? 'player.unmute' : 'player.mute'))

function toggleFocus() {
  player.fullscreen = false
  player.focus = !player.focus
}
function toggleFullscreen() {
  player.focus = false
  player.fullscreen = !player.fullscreen
}
</script>

<template>
  <div class="ctl" :class="`ctl--${variant}`">
    <button type="button" class="ctl-btn" :aria-label="t('player.share')" :title="t('player.share')" aria-haspopup="dialog" @click="player.dialog = 'share'">
      <img :src="icon.share" alt="" draggable="false" />
    </button>
    <button type="button" class="ctl-btn" :aria-label="t('player.restart')" :title="t('player.restart')" aria-haspopup="dialog" @click="player.dialog = 'restart'">
      <img :src="icon.restart" alt="" draggable="false" />
    </button>
    <button
      type="button"
      class="ctl-btn"
      :class="{ 'is-muted': player.muted }"
      :aria-pressed="player.muted"
      :aria-label="soundLabel"
      :title="soundLabel"
      @click="player.muted = !player.muted"
    >
      <img :src="player.muted ? icon.mute : icon.sound" alt="" draggable="false" />
    </button>
    <span v-if="desktop" class="ctl-rule" aria-hidden="true" />
    <button
      type="button"
      class="ctl-btn ctl-focus"
      :aria-pressed="player.focus"
      :aria-label="desktop ? undefined : focusLabel"
      :title="desktop ? undefined : focusLabel"
      @click="toggleFocus"
    >
      <img :src="player.focus ? icon.exit : icon.focus" alt="" draggable="false" />
      <span v-if="desktop">{{ focusLabel }}</span>
    </button>
    <button type="button" class="ctl-btn ctl-full" :aria-pressed="player.fullscreen" :aria-label="t('player.fullscreen')" :title="t('player.fullscreen')" @click="toggleFullscreen">
      <img :src="icon.fullscreen" alt="" draggable="false" />
    </button>
  </div>
</template>

<style scoped>
.ctl {
  display: flex;
  align-items: center;
}
.ctl-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: var(--at-color-surface-control);
  color: var(--at-color-text-player);
  font-weight: 800;
  transition: background-color 0.15s, transform 0.15s var(--at-ease);
}
.ctl-btn:hover {
  background: #e9eaf3;
}
.ctl-btn:active {
  transform: scale(0.95);
}
.ctl-btn img {
  display: block;
}
.ctl-btn.is-muted {
  background: #ffecee;
}
.ctl-full,
.ctl-full:hover {
  background: var(--at-color-brand-player);
}
.ctl-full:hover {
  filter: brightness(1.06);
}

/* compact: five 48px buttons */
.ctl--compact {
  justify-content: center;
  gap: 8px;
}
.ctl--compact .ctl-btn {
  width: 48px;
  height: 48px;
  border-radius: 15px;
}
.ctl--compact .ctl-btn img {
  width: 24px;
  height: 24px;
}

/* desktop toolbar (Figma: full 18, focus 76–224, rule 244, sound 264, restart 322, share 380) */
.ctl--desktop {
  gap: calc(10 * var(--u));
}
.ctl--desktop .ctl-btn {
  width: calc(48 * var(--u));
  height: calc(48 * var(--u));
  border-radius: calc(15 * var(--u));
}
.ctl--desktop .ctl-btn img {
  width: calc(24 * var(--u));
  height: calc(24 * var(--u));
}
.ctl--desktop .ctl-focus {
  width: calc(148 * var(--u));
  justify-content: flex-start;
  gap: 0;
  padding-inline-start: calc(12 * var(--u));
  font-size: calc(16 * var(--u));
  white-space: nowrap;
}
.ctl--desktop .ctl-focus span {
  flex: 1;
  text-align: center;
  padding-inline-end: calc(3 * var(--u));
}
.ctl-rule {
  width: 1px;
  height: calc(30 * var(--u));
  margin-inline: calc(9 * var(--u)) calc(10 * var(--u));
  background: #e1e2eb;
}
</style>
