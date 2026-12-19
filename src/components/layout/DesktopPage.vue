<script setup lang="ts">
import DesktopTopBar from './DesktopTopBar.vue'

/*
 * The desktop page frame. Everything inside is laid out in Figma pixels × var(--u), where
 * --u scales the reference width (1080 inner pages, 1198 home, 1178 player) to the space
 * beside the sidebar, never above 1px — so the 1536 frame renders 1:1 and 1280 scales it.
 * `head` is the Figma y where the content starts (top bar, title and subtitle sit above it).
 */
const props = withDefaults(
  defineProps<{
    native?: number
    head: number
    bar?: 'home' | 'inner'
    back?: boolean
    title?: string
    subtitle?: string
    /** share of the free space on the inline-start side (home sits 54 from the sidebar, 60 from the edge) */
    lean?: number
  }>(),
  { native: 1080, bar: 'inner', back: true, lean: 0.5 },
)
void props
</script>

<template>
  <div class="at-cq dpage-cq">
    <div class="dpage" :style="{ '--native': native, '--head': head, '--lean': lean }">
      <div class="dpage-head">
        <DesktopTopBar class="dpage-bar" :class="`dpage-bar--${bar}`" :variant="bar" :back="bar === 'inner' && back" />
        <h1 v-if="title" class="dpage-title">{{ title }}</h1>
        <p v-if="subtitle" class="dpage-sub">{{ subtitle }}</p>
        <slot name="head" />
      </div>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dpage-cq {
  min-height: 100%;
}
.dpage {
  --u: min(1px, calc((100cqw - 96px) / var(--native)));
  width: calc(var(--native) * var(--u));
  margin-inline-start: calc((100cqw - var(--native) * var(--u)) * var(--lean));
  padding-bottom: calc(72 * var(--u));
}
.dpage-head {
  position: relative;
  height: calc(var(--head) * var(--u));
}
.dpage-bar {
  position: absolute;
  inset-inline: 0;
}
.dpage-bar--inner {
  top: calc(24 * var(--u));
}
.dpage-bar--home {
  top: calc(14.07 * var(--u));
}
.dpage-title {
  position: absolute;
  inset-inline-start: 0;
  top: calc(78 * var(--u));
  margin: 0;
  color: var(--at-color-text-primary);
  font-weight: 900;
  font-size: calc(28 * var(--u));
  line-height: calc(52 * var(--u));
}
.dpage-sub {
  position: absolute;
  inset-inline-start: 0;
  top: calc(130 * var(--u));
  margin: 0;
  color: var(--at-color-text-secondary);
  font-weight: 600;
  font-size: calc(16 * var(--u));
  line-height: calc(36 * var(--u));
}
</style>
