<script setup lang="ts">
import Crop from '@/components/ui/Crop.vue'
import { useLocale } from '@/composables/useLocale'
import { animalBanner } from '@/data/games'
import { img } from '@/data/assets'

/* "اسم حيوان نبات • بانر": logo and tiles (916×167 desktop home, 770×140.4 tablet home). Opens the game page. */
const { to, gameName } = useLocale()
</script>

<template>
  <div class="at-cq">
    <RouterLink :to="to.details('animal')" class="banner" :aria-label="gameName('animal')">
      <Crop :src="img.posters" :crop="animalBanner" />
    </RouterLink>
  </div>
</template>

<style scoped>
.banner {
  --u: calc(100cqw / 916);
  position: relative;
  display: block;
  height: calc(167 * var(--u));
  overflow: hidden;
  border-radius: max(21px, calc(24 * var(--u)));
  transition: transform 0.25s var(--at-ease);
}
.banner:hover {
  transform: translateY(-2px);
}
</style>
