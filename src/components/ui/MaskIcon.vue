<script setup lang="ts">
import { computed } from 'vue'

/*
 * An SVG icon painted in the current text colour (used where the design recolours an icon by state).
 * The URL is quoted: small SVGs are inlined by Vite as data URLs that may contain spaces.
 */
const props = defineProps<{ src: string; size?: string }>()
const style = computed(() => ({
  '--icon': `url("${props.src.replace(/"/g, '%22')}")`,
  width: props.size ?? '20px',
  height: props.size ?? '20px',
}))
</script>

<template>
  <span class="at-mask-icon" aria-hidden="true" :style="style" />
</template>
