<script setup lang="ts">
import { developerUrl } from '@/data/games'
import { icon, img } from '@/data/assets'

/*
 * The App Store tile closing the desktop "كل الألعاب" grid (344×294.6): the cat with
 * headphones from posters.jpg and the black App Store pill. Opens the developer page.
 */
</script>

<template>
  <div class="at-cq">
    <a class="promo" :href="developerUrl" target="_blank" rel="noopener" aria-label="AppTrainers — App Store">
      <span class="promo-art"><img :src="img.posters" alt="" draggable="false" /></span>
      <span class="promo-pill">
        <img class="promo-apple" :src="icon.appleWhite" alt="" />
        <span class="promo-label">App Store</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.promo {
  --u: calc(100cqw / 344);
  position: relative;
  display: block;
  height: calc(294.596 * var(--u));
  overflow: hidden;
  background: #351065;
  border-radius: calc(20.128 * var(--u));
  transition: transform 0.2s var(--at-ease);
}
.promo:hover {
  transform: translateY(calc(-3 * var(--u)));
}
.promo-art {
  position: absolute;
  left: 0;
  top: calc(-82.34 * var(--u));
  width: calc(344 * var(--u));
  height: calc(599.255 * var(--u));
  overflow: hidden;
  border-radius: calc(21.957 * var(--u));
}
.promo-art img {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 445.22%;
  max-width: none;
}
.promo-pill {
  position: absolute;
  left: calc(72.28 * var(--u));
  top: calc(226.89 * var(--u));
  width: calc(198.532 * var(--u));
  height: calc(50.319 * var(--u));
  background: #161518;
  border: calc(0.915 * var(--u)) solid #fff;
  border-radius: calc(27.447 * var(--u));
}
.promo-apple {
  position: absolute;
  left: calc(24.7 * var(--u));
  top: calc(10.06 * var(--u));
  width: calc(27.447 * var(--u));
  height: calc(27.447 * var(--u));
}
.promo-label {
  position: absolute;
  left: calc(53.06 * var(--u));
  top: 0;
  width: calc(125.34 * var(--u));
  line-height: calc(48.48 * var(--u));
  text-align: center;
  font-family: var(--at-font-nunito);
  font-weight: 800;
  font-size: calc(23.787 * var(--u));
  color: #fff;
}
</style>
