<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { useLocale } from '@/composables/useLocale'
import { player } from '@/stores/player'
import { games, storeUrl, type GameId } from '@/data/games'
import { icon } from '@/data/assets'

/*
 * Player/Dialog: "إعادة تشغيل اللعبة؟" and "مشاركة اللعبة" (desktop 540×300, mobile 354×252).
 * A native modal <dialog>: focus stays inside, Esc and the backdrop close it.
 */
const props = defineProps<{ game: GameId; variant: 'desktop' | 'compact' }>()
const { t, gameName } = useLocale()
const el = ref<HTMLDialogElement | null>(null)
const kind = computed(() => player.dialog)
const link = computed(() => encodeURIComponent(storeUrl(props.game)))
const latin = computed(() => games[props.game].latin)

watch(
  () => player.dialog,
  async (value) => {
    await nextTick()
    const d = el.value
    if (!d) return
    if (value && !d.open) d.showModal()
    if (!value && d.open) d.close()
  },
  { immediate: true },
)

function close() {
  player.dialog = null
}
function restart() {
  player.round++
  player.dialog = null
}
function onClick(e: MouseEvent) {
  if (e.target === el.value) close()
}
</script>

<template>
  <dialog
    ref="el"
    class="dlg"
    :class="[`dlg--${variant}`, kind ? `dlg--${kind}` : '']"
    aria-labelledby="dlg-title"
    @close="close"
    @cancel.prevent="close"
    @click="onClick"
  >
    <template v-if="kind">
      <button type="button" class="dlg-close" :aria-label="t('player.close')" :title="t('player.close')" @click="close">
        <img :src="icon.close" alt="" draggable="false" />
      </button>
      <h2 id="dlg-title" class="dlg-title">{{ t(kind === 'restart' ? 'player.restartTitle' : 'player.shareTitle') }}</h2>

      <template v-if="kind === 'restart'">
        <p class="dlg-text">{{ t('player.restartText') }}</p>
        <div class="dlg-actions">
          <button type="button" class="dlg-btn dlg-btn--primary" @click="restart">{{ t('player.restartConfirm') }}</button>
          <button type="button" class="dlg-btn dlg-btn--quiet" autofocus @click="close">{{ t('player.keepPlaying') }}</button>
        </div>
      </template>

      <template v-else>
        <div class="dlg-game">
          <AppIcon :game="game" class="dlg-icon" />
          <p class="dlg-name" :class="{ 'at-latin': latin }">{{ gameName(game) }}</p>
          <p class="dlg-sub">{{ t('player.shareText') }}</p>
        </div>
        <div class="dlg-actions dlg-actions--share">
          <a class="dlg-btn dlg-btn--whatsapp" :href="`https://wa.me/?text=${link}`" target="_blank" rel="noopener">{{ t('player.whatsapp') }}</a>
          <a class="dlg-btn dlg-btn--quiet" :href="`mailto:?body=${link}`">{{ t('player.email') }}</a>
        </div>
      </template>
    </template>
  </dialog>
</template>

<style scoped>
.dlg {
  position: fixed;
  inset: 0;
  margin: auto;
  max-width: calc(100vw - 32px);
  padding: 0;
  border: 0;
  overflow: visible;
  background: var(--at-color-surface-card);
  color: var(--at-color-text-player);
  box-shadow: 0 5px 12px #0f052b3b;
}
.dlg::backdrop {
  background: rgb(9 10 25 / 0.58);
}
.dlg[open] {
  animation: dlg-in 0.2s var(--at-ease);
}
@keyframes dlg-in {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
}
.dlg-close {
  position: absolute;
  inset-inline-end: 20px;
  top: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 15px;
  background: var(--at-color-surface-control);
  transition: background-color 0.15s;
}
.dlg-close:hover {
  background: #e9eaf3;
}
.dlg-close img {
  width: 24px;
  height: 24px;
}
.dlg-title {
  position: absolute;
  margin: 0;
  font-weight: 800;
}
.dlg-text {
  position: absolute;
  margin: 0;
  display: flex;
  align-items: center;
  color: #51536a;
  font-weight: 600;
}
.dlg-actions {
  position: absolute;
  display: flex;
}
.dlg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 30px;
  font-weight: 800;
  transition: filter 0.15s, transform 0.15s var(--at-ease);
}
.dlg-btn:hover {
  filter: brightness(0.97);
}
.dlg-btn:active {
  transform: scale(0.98);
}
.dlg-btn--primary {
  background: var(--at-color-brand-player);
  color: #fff;
}
.dlg-btn--quiet {
  background: #f3f4fa;
  color: var(--at-color-text-player);
}
.dlg-btn--whatsapp {
  background: #16845d;
  color: #fff;
}
.dlg-game {
  position: absolute;
}
.dlg-icon {
  position: absolute !important;
  inset-inline-start: 0;
  top: 0;
  border-radius: 11.475px;
}
.dlg-name,
.dlg-sub {
  position: absolute;
  inset-inline-end: 0;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dlg-name {
  font-weight: 800;
}
.dlg-name.at-latin {
  font-weight: 900;
}
.dlg-sub {
  color: #696a80;
  font-weight: 800;
}

/* desktop 540×300 */
.dlg--desktop {
  width: 540px;
  height: 300px;
  border-radius: 28px;
}
.dlg--desktop .dlg-title {
  inset-inline-start: 34px;
  inset-inline-end: 80px;
  top: 20px;
  font-size: 25px;
  line-height: 48px;
}
.dlg--desktop .dlg-text {
  inset-inline: 34px 26px;
  top: 88px;
  height: 66px;
  font-size: 19px;
  line-height: 1.6;
}
.dlg--desktop .dlg-actions {
  inset-inline: 33px 32px;
  top: 204px;
  gap: 16px;
}
.dlg--desktop .dlg-btn {
  height: 60px;
  font-size: 20px;
}
.dlg--desktop .dlg-btn--primary {
  width: 237px;
}
.dlg--desktop .dlg-actions .dlg-btn--quiet {
  width: 222px;
}
.dlg--desktop .dlg-game {
  inset-inline: 35px 30px;
  top: 84px;
  height: 110px;
}
.dlg--desktop .dlg-icon {
  width: 64px;
  height: 64px;
}
.dlg--desktop .dlg-name,
.dlg--desktop .dlg-sub {
  inset-inline-start: 81px;
}
.dlg--desktop .dlg-name {
  top: 0;
  font-size: 22px;
  line-height: 36px;
}
.dlg--desktop .dlg-sub {
  top: 36px;
  font-size: 16px;
  line-height: 31px;
}
.dlg--desktop .dlg-actions--share {
  inset-inline: 30px 30px;
  gap: 18px;
}
.dlg--desktop .dlg-actions--share .dlg-btn {
  flex: 1;
  width: auto;
}

/* compact 354×252 */
.dlg--compact {
  width: 354px;
  height: 252px;
  border-radius: 28px;
}
.dlg--compact .dlg-close {
  inset-inline-end: 10px;
  top: 10px;
}
.dlg--compact .dlg-title {
  inset-inline-start: 18px;
  inset-inline-end: 62px;
  top: 10px;
  font-size: 19px;
  line-height: 48px;
}
.dlg--compact .dlg-text {
  inset-inline: 20px;
  top: 70px;
  height: 80px;
  font-size: 16px;
  line-height: 25px;
}
.dlg--compact .dlg-actions {
  inset-inline: 16px;
  top: 178px;
  gap: 10px;
}
.dlg--compact .dlg-btn {
  flex: 1;
  height: 48px;
  font-size: 15px;
}
.dlg--compact .dlg-game {
  inset-inline: 16px;
  top: 76px;
  height: 90px;
}
.dlg--compact .dlg-icon {
  top: 2px;
  width: 56px;
  height: 56px;
}
.dlg--compact .dlg-name,
.dlg--compact .dlg-sub {
  inset-inline-start: 68px;
}
.dlg--compact .dlg-name {
  top: 1px;
  font-size: 17px;
  line-height: 28px;
}
.dlg--compact .dlg-sub {
  top: 34px;
  font-size: 14px;
  line-height: 22px;
}
@media (max-width: 385px) {
  .dlg--compact {
    width: calc(100vw - 32px);
  }
}
</style>
