<script setup lang="ts">
import { formatDate } from '../logics'

defineProps<{
  date: string
}>()
</script>

<template>
  <time :datetime="date" :title="date">
    {{ formatDate(date) }}
  </time>
</template>
