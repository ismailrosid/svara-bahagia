<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initTegelGeometricMotion } from '@/design-system/templates/tegel/tegel.animations'

withDefaults(
  defineProps<{
    showTileGrid?: boolean
    showBorderStrip?: boolean
  }>(),
  {
    showTileGrid: true,
    showBorderStrip: true,
  }
)

const envRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !envRef.value) return
  ctx = gsap.context(() => {
    if (envRef.value) {
      initTegelGeometricMotion(envRef.value)
    }
  }, envRef.value)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div
    ref="envRef"
    class="absolute inset-0 overflow-hidden pointer-events-none select-none"
    aria-hidden="true"
  >
    <!-- Layer 1: Warm Cream Base -->
    <div class="absolute inset-0 bg-[#FAF4E8]" />

    <!-- Layer 2: Repeating Classic Tegel Floor Tile Pattern -->
    <svg
      v-if="showTileGrid"
      class="absolute inset-0 w-full h-full opacity-[0.14]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="tegelTilePattern" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="none" stroke="#3B2922" stroke-width="0.8" />
          <!-- Quatrefoil / Starburst Center -->
          <circle cx="48" cy="48" r="34" fill="none" stroke="#1F565E" stroke-width="1.2" />
          <polygon points="48,14 60,36 82,48 60,60 48,82 36,60 14,48 36,36" fill="#C86446" opacity="0.45" />
          <circle cx="48" cy="48" r="10" fill="#DFA943" opacity="0.7" />
          <!-- Corner Quarters -->
          <circle cx="0" cy="0" r="14" fill="#1F565E" opacity="0.4" />
          <circle cx="96" cy="0" r="14" fill="#1F565E" opacity="0.4" />
          <circle cx="0" cy="96" r="14" fill="#1F565E" opacity="0.4" />
          <circle cx="96" cy="96" r="14" fill="#1F565E" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tegelTilePattern)" />
    </svg>

    <!-- Layer 3: Vintage Tile Top Border Strip -->
    <svg
      v-if="showBorderStrip"
      viewBox="0 0 1200 32"
      preserveAspectRatio="none"
      class="absolute top-0 inset-x-0 w-full h-5 sm:h-7"
    >
      <rect width="1200" height="32" fill="#1F565E" />
      <pattern id="tegelStrip" width="32" height="32" patternUnits="userSpaceOnUse">
        <rect x="4" y="4" width="24" height="24" fill="#FAF4E8" />
        <polygon points="16,6 26,16 16,26 6,16" fill="#C86446" />
        <circle cx="16" cy="16" r="4" fill="#DFA943" />
      </pattern>
      <rect width="1200" height="32" fill="url(#tegelStrip)" />
    </svg>

    <!-- Layer 4: Subtle Rotating Geometric Medallions -->
    <svg
      viewBox="0 0 100 100"
      class="tegel-accent-spin hidden sm:block absolute bottom-10 left-8 w-20 h-20 opacity-35"
    >
      <circle cx="50" cy="50" r="44" fill="none" stroke="#C86446" stroke-width="2" stroke-dasharray="6 6" />
      <polygon points="50,12 62,38 88,50 62,62 50,88 38,62 12,50 38,38" fill="#DFA943" />
    </svg>

    <svg
      viewBox="0 0 100 100"
      class="tegel-accent-spin hidden sm:block absolute top-16 right-8 w-20 h-20 opacity-35"
    >
      <circle cx="50" cy="50" r="44" fill="none" stroke="#1F565E" stroke-width="2" stroke-dasharray="6 6" />
      <polygon points="50,12 62,38 88,50 62,62 50,88 38,62 12,50 38,38" fill="#C86446" />
    </svg>
  </div>
</template>
