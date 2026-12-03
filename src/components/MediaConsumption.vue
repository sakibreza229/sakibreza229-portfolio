<script setup lang="ts">
import type { MediaType } from '../../data/media'
import { media } from '../../data/media'

const route = useRoute()

const type = computed<MediaType>(() => route.query.type as MediaType || 'anime')
</script>

<template>
  <div font-mono>
    <div flex="~ gap-2 wrap">
      <RouterLink
        v-for="t of Object.keys(media)"
        :key="t"
        :to="{ query: { type: t } }"
        px-2
        class="border-none!"
        :class="type === t ? 'bg-[#2a2240] dark:bg-[#e6e0f8] text-[#f2ecff]! dark:text-[#110e1a]!' : ''"
      >
        {{ t }}
      </RouterLink>
    </div>

    <template v-for="t of Object.keys(media)" :key="t">
      <table v-show="type === t" w-full font-400>
        <tbody>
          <template v-for="m of media[t]" :key="m.name">
            <tr v-if="!m.state" v-bind="m.lang ? { lang: m.lang } : {}">
              <td>
                <span>{{ m.name }}</span>
                <span v-if="m.note" op50 text-xs ml-2 lt-sm:hidden>({{ m.note }})</span>
              </td>
              <td text-right op75>
                {{ m.creator }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </template>
  </div>
</template>
