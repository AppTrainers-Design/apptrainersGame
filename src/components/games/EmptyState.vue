<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { img } from '@/data/assets'

/*
 * "لسّه ما حفظت ألعاب" (empty favourites → اكتشف الألعاب) and "ما لقينا لعبة باسم «…»"
 * (no search results → بحث جديد). Mobile/tablet: centred card. Desktop: favourites is the
 * centred 980×628 card, no results the 1080×284 card with the art on the far side.
 */
const props = defineProps<{ kind: 'favorites' | 'search'; variant: 'mobile' | 'tablet' | 'desktop'; query?: string }>()
const { t, to } = useLocale()

const content = computed(() =>
  props.kind === 'favorites'
    ? { image: img.emptyFavorites, title: t('favorites.emptyTitle'), text: t('favorites.emptyText'), action: t('favorites.discover'), to: to.games() }
    : { image: img.noResults, title: t('search.noResultsTitle', { q: props.query ?? '' }), text: t('search.noResultsText'), action: t('search.newSearch'), to: to.search() },
)
const layout = computed(() => (props.variant === 'desktop' ? (props.kind === 'favorites' ? 'dfav' : 'dsearch') : props.variant))
</script>

<template>
  <section class="empty" :class="`empty--${layout}`" aria-live="polite">
    <img class="empty-art" :src="content.image" alt="" draggable="false" />
    <h2 class="empty-title">{{ content.title }}</h2>
    <p class="empty-text">{{ content.text }}</p>
    <RouterLink :to="content.to" class="empty-action at-pill">{{ content.action }}</RouterLink>
  </section>
</template>

<style scoped>
.empty {
  position: relative;
  background: var(--at-color-surface-card);
}
.empty-art {
  display: block;
  object-fit: contain;
}
.empty-title {
  margin: 0;
  color: var(--at-color-text-primary);
}
.empty-text {
  margin: 0;
  color: var(--at-color-text-secondary);
  font-weight: 600;
}
.empty-action {
  background: var(--at-color-brand-primary);
  color: #fff;
}

/* mobile & tablet (358×320 / 770×369) */
.empty--mobile,
.empty--tablet {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 22px;
  text-align: center;
}
.empty--mobile .empty-art {
  width: 154px;
  height: 115.5px;
}
.empty--tablet .empty-art {
  width: 220px;
  height: 165px;
}
.empty--mobile .empty-title,
.empty--tablet .empty-title {
  display: flex;
  align-items: center;
  min-height: 42px;
  font-weight: 800;
  font-size: 17px;
  line-height: 26px;
}
.empty--tablet .empty-title {
  font-size: 20px;
}
.empty--mobile .empty-text,
.empty--tablet .empty-text {
  display: flex;
  align-items: center;
  min-height: 54px;
  font-size: 14px;
  line-height: 22px;
}
.empty--tablet .empty-text {
  font-size: 15px;
}
.empty--mobile .empty-action,
.empty--tablet .empty-action {
  width: 176px;
  height: 46px;
  border-radius: 23px;
  font-weight: 800;
  font-size: 15px;
}

/* desktop favourites (980×628, centred in the 1080 column) */
.empty--dfav {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: calc(980 * var(--u));
  min-height: calc(628 * var(--u));
  margin-inline: auto;
  padding: calc(36.6 * var(--u)) calc(40 * var(--u)) calc(48 * var(--u));
  border-radius: calc(18.302 * var(--u));
  text-align: center;
}
.empty--dfav .empty-art {
  width: calc(316.129 * var(--u));
  height: calc(237.097 * var(--u));
}
.empty--dfav .empty-title {
  margin-top: calc(11.65 * var(--u));
  font-weight: 900;
  font-size: calc(28.285 * var(--u));
  line-height: calc(54.075 * var(--u));
}
.empty--dfav .empty-text {
  margin-top: calc(9.14 * var(--u));
  font-size: calc(17.47 * var(--u));
  line-height: calc(41.596 * var(--u));
}
.empty--dfav .empty-action {
  margin-top: calc(42.43 * var(--u));
  width: calc(176.367 * var(--u));
  height: calc(39.932 * var(--u));
  border-radius: calc(19.966 * var(--u));
  font-weight: 700;
  font-size: calc(14.143 * var(--u));
}

/* desktop no results (1080×284): text column on the start side, art on the end side */
.empty--dsearch {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: calc(284 * var(--u));
  padding-block: calc(36.67 * var(--u)) calc(40 * var(--u));
  padding-inline: calc(48.59 * var(--u)) calc(420 * var(--u));
  border-radius: calc(20.17 * var(--u));
}
.empty--dsearch .empty-art {
  position: absolute;
  inset-inline-end: calc(54.09 * var(--u));
  top: calc(22.92 * var(--u));
  width: calc(317.216 * var(--u));
  height: calc(238.37 * var(--u));
}
.empty--dsearch .empty-title {
  font-weight: 900;
  font-size: calc(29.338 * var(--u));
  line-height: calc(64.177 * var(--u));
}
.empty--dsearch .empty-text {
  margin-top: calc(7.34 * var(--u));
  font-size: calc(19.253 * var(--u));
  line-height: calc(44.007 * var(--u));
}
.empty--dsearch .empty-action {
  margin-top: calc(32.09 * var(--u));
  width: calc(182.445 * var(--u));
  height: calc(44.007 * var(--u));
  border-radius: calc(22.003 * var(--u));
  font-weight: 700;
  font-size: calc(15.586 * var(--u));
}
</style>
