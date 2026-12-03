<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { initCanvas } from '~/utils/100'

const el = ref<HTMLCanvasElement | null>(null)

onMounted(() => {
  if (!el.value)
    return
  const { ctx } = initCanvas(el.value, 400, 400)
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)'
  ctx.lineWidth = 1

  const step = 25
  for (let x = step; x < 400; x += step) {
    for (let y = step; y < 400; y += step) {
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.stroke()
    }
  }
})
</script>

<template lang="pug">
Paper
  .box.overflow-hidden.relative
    canvas(ref="el" width="400" height="400")
Note
  p Template experiment — copy <code>001.vue</code> to add your own.
</template>
