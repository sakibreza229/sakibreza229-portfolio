<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { isDark } from '~/logics'
import { initCanvas } from '~/utils/100'

const el = ref<HTMLCanvasElement | null>(null)

function draw() {
  if (!el.value)
    return
  const { ctx } = initCanvas(el.value, 400, 400)
  ctx.clearRect(0, 0, 400, 400)
  ctx.strokeStyle = isDark.value ? 'rgba(230, 224, 248, 0.35)' : 'rgba(42, 34, 64, 0.35)'
  ctx.lineWidth = 1

  const step = 25
  for (let x = step; x < 400; x += step) {
    for (let y = step; y < 400; y += step) {
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.stroke()
    }
  }
}

onMounted(draw)
watch(isDark, draw)
</script>

<template lang="pug">
Paper
  .box.overflow-hidden.relative
    canvas(ref="el" width="400" height="400")
Note
  p Template experiment — copy <code>001.vue</code> to add your own.
</template>
