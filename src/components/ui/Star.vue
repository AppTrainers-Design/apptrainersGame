<script setup lang="ts">
import { computed } from 'vue'

/*
 * The rotated gold star of the Mew Fingers artwork. Geometry is in Figma pixels of the
 * enclosing artwork and multiplied by var(--u), so it follows the scale of its parent.
 * `x` places the rotated box from the left; `cx` offsets it from the horizontal centre.
 */
const props = defineProps<{
  src: string
  y: number
  outer: number
  inner: number
  /** image inset inside the star box, % top/right/bottom/left */
  inset: [number, number, number, number]
  x?: number
  cx?: number
}>()

const u = (n: number) => `calc(${n} * var(--u))`
const box = computed(() => ({
  left: props.cx !== undefined ? `calc(50% + ${props.cx} * var(--u))` : u(props.x ?? 0),
  top: u(props.y),
  width: u(props.outer),
  height: u(props.outer),
  transform: props.cx !== undefined ? 'translateX(-50%)' : undefined,
}))
</script>

<template>
  <span class="star" :style="box" aria-hidden="true">
    <span class="star-inner" :style="{ width: u(inner), height: u(inner) }">
      <span class="star-img" :style="{ top: `${inset[0]}%`, right: `${inset[1]}%`, bottom: `${inset[2]}%`, left: `${inset[3]}%` }">
        <img :src="src" alt="" draggable="false" />
      </span>
    </span>
  </span>
</template>

<style scoped>
.star {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.star-inner {
  position: relative;
  flex: none;
  transform: rotate(-14deg);
}
.star-img {
  position: absolute;
}
.star-img img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
}
</style>
