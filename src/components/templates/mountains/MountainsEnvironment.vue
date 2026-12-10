<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initMountainAtmosphereAnimations } from '@/design-system/templates/mountains/mountains.animations'
import { MOUNTAINS_ATMOSPHERE } from '@/design-system/templates/mountains/mountains.assets'

withDefaults(
  defineProps<{
    mode?: 'morning' | 'sunset'
    showMist?: boolean
    showPines?: boolean
  }>(),
  {
    mode: 'morning',
    showMist: true,
    showPines: true,
  }
)

const envRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !envRef.value) return
  ctx = gsap.context(() => {
    if (envRef.value) {
      initMountainAtmosphereAnimations(envRef.value)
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
    <!-- Layer 1: Morning Mist or Golden-Hour Sunset Sky -->
    <div
      class="absolute inset-0"
      :style="{
        background:
          mode === 'sunset'
            ? MOUNTAINS_ATMOSPHERE.sunsetSky
            : MOUNTAINS_ATMOSPHERE.morningSky,
      }"
    />

    <!-- Layer 2: Distant Alpine Peaks -->
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      class="absolute bottom-0 inset-x-0 w-full h-[38vh] sm:h-[46vh]"
    >
      <path
        d="M0 320 L180 170 L360 270 L560 120 L780 255 L980 135 L1180 245 L1340 165 L1440 240 L1440 420 L0 420 Z"
        :fill="MOUNTAINS_ATMOSPHERE.distantPeak"
        opacity="0.7"
      />
      <!-- Secondary Sage-Olive Ridge -->
      <path
        d="M0 350 L240 230 L470 320 L710 200 L940 310 L1180 215 L1440 315 L1440 420 L0 420 Z"
        :fill="MOUNTAINS_ATMOSPHERE.midPeak"
        opacity="0.82"
      />
      <!-- Foreground Rolling Valley -->
      <path
        d="M0 375 Q 360 325 740 365 T 1440 345 L 1440 420 L 0 420 Z"
        :fill="MOUNTAINS_ATMOSPHERE.pineSlope"
        opacity="0.45"
      />
    </svg>

    <!-- Layer 3: Drifting Morning Mist & Soft Clouds -->
    <template v-if="showMist">
      <div
        class="mt-mist-drift absolute bottom-[18%] -left-16 w-[420px] sm:w-[640px] h-24 rounded-full bg-white/55 blur-2xl"
      />
      <div
        class="mt-mist-drift absolute bottom-[26%] -right-16 w-[380px] sm:w-[580px] h-20 rounded-full bg-white/45 blur-2xl"
      />
    </template>

    <!-- Layer 4: Anchored Pine Trees (Left & Right) -->
    <svg
      v-if="showPines"
      viewBox="0 0 180 280"
      class="mt-pine-sway absolute bottom-0 -left-8 sm:-left-2 w-28 sm:w-44 h-auto opacity-65 sm:opacity-85"
    >
      <polygon points="70,30 25,140 115,140" fill="#2B3E31" opacity="0.85" />
      <polygon points="70,85 18,200 122,200" fill="#2B3E31" opacity="0.9" />
      <polygon points="70,145 12,260 128,260" fill="#2B3E31" />
      <rect x="64" y="255" width="12" height="25" fill="#5E5045" />
    </svg>

    <svg
      v-if="showPines"
      viewBox="0 0 180 280"
      class="mt-pine-sway absolute bottom-0 -right-8 sm:-right-2 w-28 sm:w-44 h-auto opacity-65 sm:opacity-85 -scale-x-100"
    >
      <polygon points="70,30 25,140 115,140" fill="#2B3E31" opacity="0.85" />
      <polygon points="70,85 18,200 122,200" fill="#2B3E31" opacity="0.9" />
      <polygon points="70,145 12,260 128,260" fill="#2B3E31" />
      <rect x="64" y="255" width="12" height="25" fill="#5E5045" />
    </svg>
  </div>
</template>
