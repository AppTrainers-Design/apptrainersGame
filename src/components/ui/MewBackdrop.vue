<script setup lang="ts">
/*
 * The purple Mew Fingers backdrop: Figma's radial gradient (centre 26.39% / 50%, radii 69.44%
 * of the box on both axes, same stops at every size) under the light-ray artwork.
 * The rays keep their exported size in Figma pixels (× var(--u)) and are clipped by the box.
 */
defineProps<{ rays: string; width: number; height: number }>()
</script>

<template>
  <span class="mew-backdrop" aria-hidden="true">
    <img :src="rays" alt="" draggable="false" :style="{ width: `calc(${width} * var(--u))`, height: `calc(${height} * var(--u))` }" />
  </span>
</template>

<style scoped>
.mew-backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    69.44% 69.44% at 26.39% 50%,
    rgb(250, 223, 255) 0%,
    rgb(237, 167, 253) 8.33%,
    rgb(224, 112, 251) 16.67%,
    rgb(217, 84, 249) 20.83%,
    rgb(210, 56, 248) 25%,
    rgb(204, 28, 247) 29.17%,
    rgb(200, 14, 247) 31.25%,
    rgb(197, 0, 246) 33.33%,
    rgb(142, 2, 196) 50%,
    rgb(115, 3, 171) 58.33%,
    rgb(87, 4, 146) 66.67%,
    rgb(68, 3, 119) 83.33%,
    rgb(49, 2, 91) 100%
  );
}
.mew-backdrop img {
  position: absolute;
  top: 0;
  left: 0;
  max-width: none;
  display: block;
}
</style>
