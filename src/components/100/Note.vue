<script setup lang='ts'>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
let no = route.path.replace(/^\/100\/?/, '')
if (no.startsWith('x'))
  no = no.slice(1)

const hide = Boolean(route.query.shot || route.query.hideFrame)
const active = ref(false)
</script>

<template lang='pug'>
.note.font-normal.font-mono(:class='{active}' v-if='!hide')
  .handle.fixed.border.border-base.text-center.p-2.op50.bg-base.bg-opacity-60(@click='active=true') i
  .modal-bg.fixed.top-0.left-0.right-0.bottom-0(class="bg-[#0c0814]" @click='active=false')
  .content.border.border-base.p-8.fixed.bottom-0.bg-base.shadow
    slot

    br
    a.link.mr-3(:href='`https://github.com/sakibreza229`' target='_blank') github
</template>

<style lang='stylus' scoped>
.note
  .handle
    left calc(50% - 20px)
    width 40px
    height 40px
    bottom -2px
    cursor default

  .content
    pointer-events none
    left 50%
    width 500px
    max-width 100vw
    min-height 100px
    transform translate(-50%, 110%)
    transition 0.3s all ease-in-out

  .modal-bg
    pointer-events none
    opacity 0
    transition 0.2s opacity ease-in-out

.note.active
  .content
    display block
    transform translate(-50%, 0)
    pointer-events auto
  .modal-bg
    opacity 0.2
    pointer-events auto
</style>
