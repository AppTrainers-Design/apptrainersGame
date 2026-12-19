<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { categories, games, type GameId } from '@/data/games'

/*
 * "كيف تلعب؟" — three numbered steps. Desktop card (687.75×374.1, badges in the category
 * pastel and game colour, page scale var(--u)); mobile/tablet card (pink badges, fixed px).
 */
const props = defineProps<{ game: GameId; variant: 'mobile' | 'tablet' | 'desktop' }>()
const { t, tm, rt, steps } = useLocale()
const digits = computed(() => (tm('details.digits') as unknown[]).map((d) => rt(d as never)))
const tone = computed(() => {
  const c = categories[games[props.game].category]
  return { background: c.pastel, color: games[props.game].color }
})
</script>

<template>
  <section class="how" :class="`how--${variant}`">
    <h2 class="how-title">{{ t('details.howToPlay') }}</h2>
    <ol class="how-steps">
      <li v-for="(step, i) in steps(game)" :key="i" class="how-step">
        <span class="how-badge" :style="variant === 'desktop' ? tone : undefined" aria-hidden="true">{{ digits[i] }}</span>
        <span class="how-text">{{ step }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.how {
  background: var(--at-color-surface-card);
}
.how-title {
  margin: 0;
  color: var(--at-color-text-primary);
}
.how-steps {
  margin: 0;
  padding: 0;
  list-style: none;
}
.how-step {
  display: flex;
  align-items: center;
}
.how-badge {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
}
.how-text {
  flex: 1;
  min-width: 0;
  color: var(--at-color-text-primary);
  font-weight: 600;
}

/* mobile & tablet */
.how--mobile,
.how--tablet {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 16px;
  border-radius: 20px;
}
.how--mobile .how-title,
.how--tablet .how-title {
  font-weight: 800;
  font-size: 18px;
  line-height: 34px;
}
.how--tablet .how-title {
  font-size: 21px;
}
.how--mobile .how-steps,
.how--tablet .how-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.how--mobile .how-step,
.how--tablet .how-step {
  gap: 12px;
  min-height: 46px;
}
.how--tablet .how-step {
  min-height: 42px;
}
.how--mobile .how-badge,
.how--tablet .how-badge {
  width: 34px;
  height: 34px;
  background: var(--at-color-surface-brand-subtle);
  color: var(--at-color-text-action);
  font-weight: 800;
  font-size: 15px;
}
.how--mobile .how-text,
.how--tablet .how-text {
  font-size: 14px;
  line-height: 21px;
}
.how--tablet .how-text {
  font-size: 15px;
}

/* desktop */
.how--desktop {
  position: relative;
  height: calc(374.136 * var(--u));
  border-radius: calc(20.174 * var(--u));
  filter: drop-shadow(0 calc(4.585 * var(--u)) calc(6.419 * var(--u)) #1c0f3b14);
}
.how--desktop .how-title {
  position: absolute;
  inset-inline-start: calc(33.93 * var(--u));
  top: calc(23.84 * var(--u));
  line-height: calc(55.02 * var(--u));
  font-size: calc(26.593 * var(--u));
  font-weight: 900;
}
.how--desktop .how-steps {
  position: absolute;
  left: calc(27.51 * var(--u));
  right: calc(27.51 * var(--u));
  top: calc(98.12 * var(--u));
}
.how--desktop .how-step {
  position: relative;
  height: calc(85.28 * var(--u));
  align-items: flex-start;
}
.how--desktop .how-step:not(:last-child)::after {
  content: '';
  position: absolute;
  inset-inline: calc(9.17 * var(--u)) 0;
  top: calc(74.28 * var(--u));
  height: max(1px, calc(0.917 * var(--u)));
  background: var(--at-color-border-subtle);
}
.how--desktop .how-badge {
  position: absolute;
  inset-inline-start: calc(9.17 * var(--u));
  top: calc(10.09 * var(--u));
  width: calc(47.684 * var(--u));
  height: calc(47.684 * var(--u));
  font-weight: 700;
  font-size: calc(15.589 * var(--u));
}
.how--desktop .how-text {
  position: absolute;
  inset-inline: calc(78.86 * var(--u)) 0;
  top: calc(5.5 * var(--u));
  min-height: calc(54.1 * var(--u));
  display: flex;
  align-items: center;
  font-size: calc(18.34 * var(--u));
  line-height: 1.5;
}
</style>
