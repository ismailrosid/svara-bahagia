<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { CtaGiftScene } from '@/three/CtaGiftScene'
import { useReducedMotion } from '@/composables/useReducedMotion'

const containerRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let sceneInstance: CtaGiftScene | null = null

onMounted(() => {
  if (containerRef.value) {
    sceneInstance = new CtaGiftScene(containerRef.value, prefersReducedMotion.value)
  }
})

onUnmounted(() => {
  sceneInstance?.dispose()
  sceneInstance = null
})
</script>

<template>
  <div
    ref="containerRef"
    class="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] select-none"
    aria-label="3D festive gift box with ribbon and floating confetti"
    role="img"
  />
</template>
