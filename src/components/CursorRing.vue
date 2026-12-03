<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const ringRef = ref<HTMLDivElement | null>(null)

onMounted(() => {
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  if (isTouchDevice)
    return

  const ring = ringRef.value
  if (!ring)
    return

  let ringAnim: Animation | null = null
  let ringX = -100
  let ringY = -100
  let targetX = -100
  let targetY = -100
  let isHovering = false
  let hoverType: 'none' | 'link' | 'photo' = 'none'
  let rafId: number | null = null

  function tickRing() {
    ringX += (targetX - ringX) * 0.22
    ringY += (targetY - ringY) * 0.22
    if (ring) {
      ring.style.left = `${ringX}px`
      ring.style.top = `${ringY}px`
    }
    rafId = requestAnimationFrame(tickRing)
  }

  function checkInteractive(el: HTMLElement | null): { isInteractive: boolean, type: 'none' | 'link' | 'photo' } {
    if (!el)
      return { isInteractive: false, type: 'none' }

    let node: HTMLElement | null = el
    while (node && node !== document.body && node !== document.documentElement) {
      // Check if hovering an image on the photos page or gallery
      if (
        node.tagName === 'IMG'
        && (
          node.hasAttribute('data-photo-index')
          || node.closest('.photos')
          || node.closest('.photo-grid')
          || window.location.pathname.startsWith('/photos')
        )
      ) {
        return { isInteractive: true, type: 'photo' }
      }

      // Check if hovering links, buttons, or role="button"
      const tag = node.tagName
      if (
        tag === 'A'
        || tag === 'BUTTON'
        || node.getAttribute('role') === 'button'
        || node.classList.contains('cursor-pointer')
      ) {
        return { isInteractive: true, type: 'link' }
      }

      node = node.parentElement
    }
    return { isInteractive: false, type: 'none' }
  }

  function onPointerMove(e: PointerEvent) {
    targetX = e.clientX
    targetY = e.clientY

    const { isInteractive, type } = checkInteractive(e.target as HTMLElement)

    if (isInteractive) {
      if (!isHovering || hoverType !== type) {
        isHovering = true
        hoverType = type

        const targetScale = type === 'photo' ? '2.4' : '1.4'
        const currentTransform = ring.style.transform || 'translate(-50%, -50%) scale(0.3)'

        if (ringAnim)
          ringAnim.cancel()

        ringAnim = ring.animate(
          [
            {
              opacity: ring.style.opacity || '0',
              transform: currentTransform,
            },
            {
              opacity: '1',
              transform: `translate(-50%, -50%) scale(${targetScale})`,
            },
          ],
          {
            duration: 250,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          },
        )
      }
    }
    else if (isHovering) {
      isHovering = false
      hoverType = 'none'

      const currentTransform = ring.style.transform || 'translate(-50%, -50%) scale(1)'

      if (ringAnim)
        ringAnim.cancel()

      ringAnim = ring.animate(
        [
          {
            opacity: '1',
            transform: currentTransform,
          },
          {
            opacity: '0',
            transform: 'translate(-50%, -50%) scale(0.3)',
          },
        ],
        {
          duration: 200,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      )
    }
  }

  function onPointerLeave() {
    isHovering = false
    hoverType = 'none'
    if (ringAnim)
      ringAnim.cancel()
    ringAnim = ring?.animate(
      [
        { opacity: ring.style.opacity || '1', transform: ring.style.transform || 'translate(-50%, -50%) scale(1)' },
        { opacity: '0', transform: 'translate(-50%, -50%) scale(0.3)' },
      ],
      {
        duration: 200,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      },
    ) || null
  }

  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerleave', onPointerLeave, { passive: true })
  rafId = requestAnimationFrame(tickRing)

  onUnmounted(() => {
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerleave', onPointerLeave)
    if (rafId)
      cancelAnimationFrame(rafId)
    if (ringAnim)
      ringAnim.cancel()
  })
})
</script>

<template>
  <div
    id="cursor-ring"
    ref="ringRef"
    class="fixed pointer-events-none z-[9999] rounded-full bg-white opacity-0 top-0 left-0"
    style="width: 18px; height: 18px; mix-blend-mode: difference; transform: translate(-50%, -50%) scale(0.3); will-change: left, top, transform, opacity;"
  />
</template>

<style scoped>
#cursor-ring {
  backdrop-filter: invert(0);
}
</style>
