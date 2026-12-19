<script setup lang="ts">
import type { Crop } from '@/data/games'

/*
 * One region of a sprite sheet, placed with the exact percentages Figma exports for the image fill.
 * `ratio` (the box's width / height in the design) keeps that region undistorted when the box
 * takes another shape — a card on a wider phone — by covering the box, centred, like object-fit.
 */
defineProps<{ src: string; crop: Crop; alt?: string; ratio?: number }>()
</script>

<template>
  <span class="at-crop" :class="{ 'crop--cover': ratio }" :style="ratio ? { '--ratio': ratio } : undefined">
    <span v-if="ratio" class="crop-box">
      <img
        :src="src"
        :alt="alt ?? ''"
        draggable="false"
        :style="{ left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }"
      />
    </span>
    <img
      v-else
      :src="src"
      :alt="alt ?? ''"
      draggable="false"
      :style="{ left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }"
    />
  </span>
</template>

<style scoped>
.at-crop {
  border-radius: inherit;
}
.crop--cover {
  container-type: size;
}
.crop-box {
  position: absolute;
  left: 50%;
  top: 50%;
  width: max(100cqw, 100cqh * var(--ratio));
  height: max(100cqh, 100cqw / var(--ratio));
  transform: translate(-50%, -50%);
}
.crop-box img {
  position: absolute;
  max-width: none;
}
</style>
