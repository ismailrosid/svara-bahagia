<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { HeroCelebrationScene } from '@/three/HeroCelebrationScene'
import { useReducedMotion } from '@/composables/useReducedMotion'

const containerRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let sceneInstance: HeroCelebrationScene | null = null

onMounted(() => {
  if (containerRef.value) {
    sceneInstance = new HeroCelebrationScene(containerRef.value, prefersReducedMotion.value)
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
    class="relative w-full h-[360px] sm:h-[420px] lg:h-[410px] xl:h-[450px] select-none"
    aria-label="Interactive 3D celebration composition with pastel balloons, gift box, and invitation envelope"
    role="img"
  />
</template>
