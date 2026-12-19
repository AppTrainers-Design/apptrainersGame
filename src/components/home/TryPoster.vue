<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { developerUrl } from '@/data/games'
import { icon, img } from '@/data/assets'

/*
 * "بوستر • جرّب ألعابنا": the cat with headphones and the App Store pill (developer page).
 * 245×430.7 on the desktop home, 318×559 beside the favourites — the same poster, scaled.
 */
const { t } = useLocale()
</script>

<template>
  <div class="at-cq">
    <a class="poster" :href="developerUrl" target="_blank" rel="noopener">
      <span class="poster-art" aria-hidden="true"><img :src="img.posters" alt="" draggable="false" /></span>
      <span class="poster-title">{{ t('home.tryOurGames') }}</span>
      <span class="poster-pill">
        <img :src="icon.appleWhite" alt="" draggable="false" />
        <span class="at-latin">App Store</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.poster {
  --u: calc(100cqw / 245);
  position: relative;
  display: block;
  height: calc(430.657 * var(--u));
  overflow: hidden;
  border-radius: calc(20.346 * var(--u));
  background: #351065;
  transition: transform 0.25s var(--at-ease);
}
.poster:hover {
  transform: translateY(calc(-3 * var(--u)));
}
.poster-art img {
  position: absolute;
  left: 0;
  top: 0;
  width: 445.22%;
  height: 100%;
  max-width: none;
}
.poster-title {
  position: absolute;
  inset-inline: 0;
  top: calc(8.48 * var(--u));
  text-align: center;
  color: #fff;
  font-weight: 900;
  font-size: calc(33.91 * var(--u));
  line-height: calc(56.799 * var(--u));
}
.poster-pill {
  position: absolute;
  left: calc(30.52 * var(--u));
  top: calc(355.21 * var(--u));
  width: calc(183.962 * var(--u));
  height: calc(46.626 * var(--u));
  border: calc(0.848 * var(--u)) solid #fff;
  border-radius: calc(25.433 * var(--u));
  background: #161518;
  transition: transform 0.15s var(--at-ease);
}
.poster:hover .poster-pill {
  transform: scale(1.03);
}
.poster-pill img {
  position: absolute;
  left: calc(22.04 * var(--u));
  top: calc(8.47 * var(--u));
  width: calc(25.433 * var(--u));
  height: calc(25.433 * var(--u));
}
.poster-pill span {
  position: absolute;
  left: calc(48.32 * var(--u));
  top: calc(-1.71 * var(--u));
  width: calc(116.142 * var(--u));
  text-align: center;
  color: #fff;
  font-weight: 800;
  font-size: calc(22.042 * var(--u));
  line-height: calc(46.626 * var(--u));
  white-space: nowrap;
}
</style>
