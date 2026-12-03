<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <div class="mt-10 mb-6 prose m-auto flex slide-enter animate-delay-1200! copyright">
    <span class="text-sm op60"><a target="_blank" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a> · 2022-{{ year }} © <RouterLink to="/" class="uppercase">Sakib Reza</RouterLink>. All rights reserved.</span>
    <div class="flex-auto" />
  </div>
</template>

<style>
.no-copyright ~ .copyright {
  display: none;
}
</style>
