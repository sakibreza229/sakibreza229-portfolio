<script setup lang="ts">
import { useRoute } from 'vue-router/auto'

const inactiveStyle = 'opacity-20 hover:opacity-50'
const activeStyle = 'opacity-100 underline'

const route = useRoute()
</script>

<template>
  <div class="prose m-auto mb-8 select-none animate-none! op100!">
    <div mb-0 flex="~ col gap-1 sm:row sm:gap-3 wrap" text-3xl>
      <RouterLink to="/posts" class="!border-none" :class="route.path === '/posts' ? activeStyle : inactiveStyle">
        Blog
      </RouterLink>
      <RouterLink to="/notes" class="!border-none" :class="route.path === '/notes' ? activeStyle : inactiveStyle">
        Notes
      </RouterLink>
      <RouterLink to="/use" class="!border-none" :class="route.path === '/use' ? activeStyle : inactiveStyle">
        Uses
      </RouterLink>
      <RouterLink to="/dotfile" class="!border-none" :class="route.path === '/dotfile' ? activeStyle : inactiveStyle">
        Dotfile
      </RouterLink>
      <RouterLink to="/media" class="!border-none" :class="route.path === '/media' ? activeStyle : inactiveStyle">
        Media
      </RouterLink>
    </div>
  </div>
</template>
