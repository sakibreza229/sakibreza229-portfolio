<script setup lang='ts'>
import { useTitle } from '@vueuse/core'
import { works } from '~/data/100-works'
import { isDark, toggleDark } from '~/logics'

const avaliable_works = works.filter(i => !i.draft)

useTitle('100 days')
</script>

<template lang='pug'>
.paper
  .centered.index-page
    h1.font-mono.mb-2.text-lg.font-bold.mb-4 100 days
    pre.grid.gap-x-4.gap-y-1(class="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3")
      router-link.link.block.mr-4(v-for='work of avaliable_works' :key='work.no' :to='`/100/${work.no}`')
        span.mr-2.opacity-50 {{ work.no }}
        b {{ work.name }}
    h1.font-mono.mb-2.mt-8
      router-link.link(to='/') ← portfolio
      span.mx-1.op75 .
      a.link(href='https://sakibreza.me' target='_blank') @sakibreza
      span.mx-1.op75 .
      a.link(href='https://github.com/sakibreza' target='_blank') github
      span.mx-1.op75 .
      button.link(@click="toggleDark") {{ isDark ? 'dark' : 'light' }}
      br
      span.text-gray-300 from 2026/12/03
</template>
