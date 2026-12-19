<script setup lang="ts">
import { computed } from 'vue'
import GamePoster from './GamePoster.vue'
import SaveButton from '@/components/ui/SaveButton.vue'
import { useLocale } from '@/composables/useLocale'
import { games, type GameId } from '@/data/games'

/*
 * Mobile/Game card (173×140) and Tablet/Game card (244.67×180): poster, heart, name, category.
 * Width follows the grid; height is fixed by the responsive spec. Tapping the card opens the details.
 */
const props = defineProps<{ game: GameId; variant: 'mobile' | 'tablet' }>()
const { t, to, gameName } = useLocale()
const g = computed(() => games[props.game])
</script>

<template>
  <article class="gcard" :class="`gcard--${variant}`">
    <RouterLink :to="to.details(game)" class="gcard-link">
      <span class="gcard-poster"><GamePoster :game="game" :variant="variant" /></span>
      <span class="gcard-name" :class="{ 'at-latin': g.latin }">{{ gameName(game) }}</span>
      <span class="gcard-cat">{{ t(`categories.${g.category}`) }}</span>
    </RouterLink>
    <SaveButton
      class="gcard-save"
      :game="game"
      hit="44px"
      :size="variant === 'mobile' ? '30px' : '32px'"
      :icon-size="variant === 'mobile' ? '15px' : '16px'"
    />
  </article>
</template>

<style scoped>
.gcard {
  position: relative;
  min-width: 0;
  background: var(--at-color-surface-card);
  border: 1px solid var(--at-color-border-card);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.2s var(--at-ease), box-shadow 0.2s var(--at-ease);
}
.gcard:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px #140a3814;
}
.gcard-link {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
}
.gcard-poster {
  position: absolute;
  top: 5px;
  left: 5px;
  right: 5px;
  overflow: hidden;
  border-radius: 14px;
}
.gcard-name,
.gcard-cat {
  position: absolute;
  display: block;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcard-name {
  left: 5px;
  right: 5px;
  color: var(--at-color-text-primary);
  font-weight: 800;
}
.gcard-name.at-latin {
  font-weight: 900;
}
.gcard-cat {
  left: 10px;
  right: 10px;
  color: var(--at-color-text-secondary);
  font-weight: 600;
}
.gcard-save {
  position: absolute;
  top: 1px;
  left: 1px;
}

/* Mobile/Game card */
.gcard--mobile {
  height: 140px;
}
.gcard--mobile .gcard-poster {
  height: 85px;
}
.gcard--mobile .gcard-name {
  top: 91px;
  font-size: 14px;
  line-height: 23px;
}
.gcard--mobile .gcard-cat {
  top: 113px;
  font-size: 12px;
  line-height: 21px;
}

/* Tablet/Game card */
.gcard--tablet {
  height: 180px;
}
.gcard--tablet .gcard-poster {
  height: 120px;
}
.gcard--tablet .gcard-name {
  top: 126px;
  font-size: 16px;
  line-height: 26px;
}
.gcard--tablet .gcard-cat {
  top: 150px;
  font-size: 13px;
  line-height: 24px;
}
</style>
