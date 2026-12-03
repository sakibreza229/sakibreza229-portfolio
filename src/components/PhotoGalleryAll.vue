<script setup lang="ts">
import { computed } from 'vue'
import { galleryView } from '~/logics'
import PhotoGrid from './PhotoGrid.vue'

export interface Photo {
  url: string
  text: string
}

const props = defineProps<{
  limit?: number
}>()

const raw: Photo[] = [
  {
    url: '/photos/setup.jpg',
    text: 'Minimalist Arch Linux & Hyprland desk setup at dusk',
  },
]

const photos = computed(() => {
  if (props.limit)
    return raw.slice(0, props.limit)
  return raw
})

function toggleView() {
  galleryView.value = galleryView.value === 'cover' ? 'contain' : 'cover'
}
</script>

<template>
  <div flex="~ gap-1 col items-center justify-center" absolute sm:fixed left-6 top-20>
    <button
      title="Switch view"
      rounded-full p2 op20 hover="op100 bg-#8881"
      @click="toggleView"
    >
      <div :class="galleryView === 'cover' ? 'i-ri-grid-line' : 'i-ri-layout-masonry-line'" />
    </button>
  </div>
  <PhotoGrid :photos="photos" :view="galleryView" />
</template>
