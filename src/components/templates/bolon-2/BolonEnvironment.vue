<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initBolonCulturalAnimations } from '@/design-system/templates/bolon-2/bolon.animations'
import { BOLON_ATMOSPHERE } from '@/design-system/templates/bolon-2/bolon.assets'

withDefaults(
  defineProps<{
    showArchitecture?: boolean
    showUlosBorders?: boolean
  }>(),
  {
    showArchitecture: true,
    showUlosBorders: true,
  }
)

const envRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !envRef.value) return
  ctx = gsap.context(() => {
    if (envRef.value) {
      initBolonCulturalAnimations(envRef.value)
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
    <!-- Layer 1: Warm Heritage Atmosphere -->
    <div
      class="absolute inset-0"
      :style="{ background: BOLON_ATMOSPHERE.warmHeritageGlow }"
    />

    <!-- Layer 2: Ulos-Inspired Symmetrical Top Textile Band -->
    <svg
      v-if="showUlosBorders"
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      class="bolon-motif-reveal absolute top-0 inset-x-0 w-full h-7 sm:h-9 opacity-80"
    >
      <rect width="1200" height="44" fill="#1C1917" />
      <rect y="6" width="1200" height="4" fill="#C49A45" />
      <rect y="34" width="1200" height="4" fill="#7A1E24" />
      <pattern id="ulosTop" width="40" height="24" patternUnits="userSpaceOnUse" y="10">
        <polygon points="20,2 38,12 20,22 2,12" fill="none" stroke="#C49A45" stroke-width="1.6" />
        <polygon points="20,7 28,12 20,17 12,12" fill="#7A1E24" />
      </pattern>
      <rect y="10" width="1200" height="24" fill="url(#ulosTop)" />
    </svg>

    <!-- Layer 3: Rumah Bolon Architectural Silhouette -->
    <svg
      v-if="showArchitecture"
      viewBox="0 0 1440 360"
      preserveAspectRatio="none"
      class="absolute bottom-0 inset-x-0 w-full h-[28vh] sm:h-[34vh] opacity-20"
    >
      <!-- Sweeping Saddle Roof of Rumah Bolon -->
      <path
        d="M280 180 Q 720 260 1160 180 L 1060 300 L 380 300 Z"
        fill="#5C4033"
      />
      <path
        d="M240 165 Q 720 250 1200 165 L 1160 190 Q 720 272 280 190 Z"
        fill="#7A1E24"
      />
      <!-- Supporting Timber Pillars -->
      <rect x="440" y="270" width="24" height="90" fill="#1C1917" />
      <rect x="640" y="270" width="24" height="90" fill="#1C1917" />
      <rect x="780" y="270" width="24" height="90" fill="#1C1917" />
      <rect x="980" y="270" width="24" height="90" fill="#1C1917" />
    </svg>

    <!-- Layer 4: Subtle Warm Ambient Gold Motes -->
    <div
      v-for="n in 6"
      :key="n"
      class="bolon-mote absolute w-1.5 h-1.5 rounded-full bg-[#C49A45]/45"
      :style="{
        left: `${12 + n * 14}%`,
        top: `${25 + (n % 3) * 18}%`,
      }"
    />
  </div>
</template>
