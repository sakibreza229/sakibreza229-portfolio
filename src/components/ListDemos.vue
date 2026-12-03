<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
import { computed } from 'vue'

export interface DemoItem {
  title: string
  date: string
  link?: string
  image?: string
  video?: string
}

const demoItems: DemoItem[] = []

const breakpoints = useBreakpoints(breakpointsTailwind)

const cols = computed(() => {
  if (breakpoints.xl.value)
    return 3
  if (breakpoints.lg.value)
    return 2
  return 1
})

const parts = computed(() => {
  const result = Array.from({ length: cols.value }, () => [] as DemoItem[])
  demoItems.forEach((item, i) => {
    result[i % cols.value].push(item)
  })
  return result
})
</script>

<template>
  <div v-if="demoItems.length === 0" class="prose m-auto text-center py-12 op50">
    Demos coming soon.
  </div>
  <div v-else grid="~ cols-1 lg:cols-2 xl:cols-3 gap-4">
    <div v-for="items, idx of parts" :key="idx" flex="~ col gap-4">
      <div
        v-for="item in items"
        :key="item.date + item.title"
        class="slide-enter border border-base rounded-lg overflow-hidden bg-base"
        :style="{
          '--enter-stage': idx + 1,
        }"
      >
        <video v-if="item.video" :src="item.video" autoplay loop muted playsinline class="w-full block" />
        <img v-else-if="item.image" :src="item.image" :alt="item.title" class="w-full block">
        <div class="p-4 flex items-center justify-between gap-2">
          <a v-if="item.link" :href="item.link" target="_blank" class="font-medium hover:underline">
            {{ item.title }}
          </a>
          <span v-else class="font-medium">{{ item.title }}</span>
          <span class="text-xs op50">{{ item.date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
