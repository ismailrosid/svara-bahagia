<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initLivingEnvironmentAnimations } from '@/design-system/templates/mulyo/mulyo.animations'
import { MULYO_ENVIRONMENT_LAYERS } from '@/design-system/templates/mulyo/mulyo.assets'

withDefaults(
  defineProps<{
    showLandscape?: boolean
    showCarvedCorners?: boolean
    showFallingLeaves?: boolean
  }>(),
  {
    showLandscape: true,
    showCarvedCorners: true,
    showFallingLeaves: true,
  }
)

const envRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !envRef.value) return
  ctx = gsap.context(() => {
    if (envRef.value) {
      initLivingEnvironmentAnimations(envRef.value)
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
    <!-- Layer 1: Vintage Landscape Background -->
    <div
      v-if="showLandscape"
      class="absolute inset-0"
      :style="{ background: MULYO_ENVIRONMENT_LAYERS.vintageSkyGradient }"
    />

    <svg
      v-if="showLandscape"
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      class="absolute bottom-0 inset-x-0 w-full h-[38vh] sm:h-[42vh] opacity-75"
    >
      <!-- Distant Misty Hills -->
      <path
        d="M0 240 Q 260 150 540 220 T 1080 190 T 1440 230 L 1440 420 L 0 420 Z"
        :fill="MULYO_ENVIRONMENT_LAYERS.distantHillsFill"
      />
      <!-- Midground Garden Hills -->
      <path
        d="M0 295 Q 340 225 720 285 T 1440 265 L 1440 420 L 0 420 Z"
        :fill="MULYO_ENVIRONMENT_LAYERS.midgroundHillsFill"
        opacity="0.7"
      />
    </svg>

    <!-- Layer 2: Distant Trees (Slow Sway) -->
    <svg
      viewBox="0 0 160 280"
      class="mulyo-tree-distant hidden sm:block absolute bottom-8 left-[14%] w-24 md:w-32 h-auto opacity-35"
    >
      <path d="M80 280 L80 120" stroke="#5F6F52" stroke-width="5" stroke-linecap="round" />
      <circle cx="80" cy="100" r="46" fill="#7C9070" />
      <circle cx="52" cy="122" r="34" fill="#7C9070" />
      <circle cx="108" cy="120" r="34" fill="#5F6F52" />
    </svg>

    <svg
      viewBox="0 0 160 280"
      class="mulyo-tree-distant hidden sm:block absolute bottom-8 right-[14%] w-24 md:w-32 h-auto opacity-35"
    >
      <path d="M80 280 L80 120" stroke="#5F6F52" stroke-width="5" stroke-linecap="round" />
      <circle cx="80" cy="100" r="46" fill="#7C9070" />
      <circle cx="54" cy="124" r="32" fill="#5F6F52" />
      <circle cx="106" cy="122" r="34" fill="#7C9070" />
    </svg>

    <!-- Layer 3: Foreground Illustrated Trees (Trunks Planted, Only Canopy Sways) -->
    <svg
      viewBox="0 0 260 520"
      class="absolute -bottom-4 -left-20 sm:-left-10 w-36 sm:w-64 md:w-76 h-auto opacity-50 sm:opacity-85"
    >
      <!-- Trunk & Branches -->
      <path
        d="M85 520 C90 410, 75 300, 105 180 M92 310 C125 270, 155 250, 185 215 M88 265 C60 230, 42 200, 30 165"
        fill="none"
        stroke="#6B5A4E"
        stroke-width="10"
        stroke-linecap="round"
      />
      <!-- Layered Sage Foliage -->
      <g class="mulyo-canopy-sway">
        <circle cx="110" cy="145" r="72" fill="#7C9070" opacity="0.85" />
        <circle cx="58" cy="190" r="56" fill="#5F6F52" opacity="0.78" />
        <circle cx="165" cy="200" r="58" fill="#8FA382" opacity="0.85" />
        <circle cx="120" cy="235" r="46" fill="#7C9070" opacity="0.75" />
        <!-- Subtle Blossoms in Canopy -->
        <circle cx="135" cy="140" r="9" fill="#D8A7B1" opacity="0.8" />
        <circle cx="72" cy="175" r="7" fill="#FAF6EF" opacity="0.8" />
        <circle cx="178" cy="195" r="8" fill="#D8A7B1" opacity="0.75" />
      </g>
    </svg>

    <svg
      viewBox="0 0 260 520"
      class="absolute -bottom-4 -right-20 sm:-right-10 w-36 sm:w-64 md:w-76 h-auto opacity-50 sm:opacity-85"
    >
      <path
        d="M175 520 C170 410, 185 300, 155 180 M168 310 C135 270, 105 250, 75 215 M172 265 C200 230, 218 200, 230 165"
        fill="none"
        stroke="#6B5A4E"
        stroke-width="10"
        stroke-linecap="round"
      />
      <g class="mulyo-canopy-sway">
        <circle cx="150" cy="145" r="72" fill="#7C9070" opacity="0.85" />
        <circle cx="202" cy="190" r="56" fill="#5F6F52" opacity="0.78" />
        <circle cx="95" cy="200" r="58" fill="#8FA382" opacity="0.85" />
        <circle cx="140" cy="235" r="46" fill="#7C9070" opacity="0.75" />
        <circle cx="125" cy="140" r="9" fill="#D8A7B1" opacity="0.8" />
        <circle cx="188" cy="175" r="7" fill="#FAF6EF" opacity="0.8" />
        <circle cx="82" cy="195" r="8" fill="#D8A7B1" opacity="0.75" />
      </g>
    </svg>

    <!-- Layer 4: Traditional Carved Top Corner Ornaments -->
    <svg
      v-if="showCarvedCorners"
      viewBox="0 0 220 220"
      class="absolute top-0 left-0 w-36 sm:w-52 md:w-60 h-auto opacity-80"
    >
      <path
        d="M0 0 L200 0 C140 22, 105 55, 85 100 C60 140, 25 165, 0 200 Z"
        fill="#C5A059"
        opacity="0.16"
      />
      <path
        d="M12 12 C75 18, 120 42, 155 12 M12 12 C18 75, 42 120, 12 155"
        fill="none"
        stroke="#C5A059"
        stroke-width="2"
        opacity="0.75"
      />
      <circle cx="48" cy="48" r="18" fill="none" stroke="#C5A059" stroke-width="1.5" opacity="0.65" />
      <circle cx="48" cy="48" r="7" fill="#D8A7B1" opacity="0.75" />
      <path
        d="M78 24 C95 45, 95 65, 72 78 C58 55, 62 38, 78 24Z"
        fill="#7C9070"
        opacity="0.5"
      />
      <path
        d="M24 78 C45 95, 65 95, 78 72 C55 58, 38 62, 24 78Z"
        fill="#7C9070"
        opacity="0.5"
      />
    </svg>

    <svg
      v-if="showCarvedCorners"
      viewBox="0 0 220 220"
      class="absolute top-0 right-0 w-36 sm:w-52 md:w-60 h-auto opacity-80 -scale-x-100"
    >
      <path
        d="M0 0 L200 0 C140 22, 105 55, 85 100 C60 140, 25 165, 0 200 Z"
        fill="#C5A059"
        opacity="0.16"
      />
      <path
        d="M12 12 C75 18, 120 42, 155 12 M12 12 C18 75, 42 120, 12 155"
        fill="none"
        stroke="#C5A059"
        stroke-width="2"
        opacity="0.75"
      />
      <circle cx="48" cy="48" r="18" fill="none" stroke="#C5A059" stroke-width="1.5" opacity="0.65" />
      <circle cx="48" cy="48" r="7" fill="#D8A7B1" opacity="0.75" />
      <path
        d="M78 24 C95 45, 95 65, 72 78 C58 55, 62 38, 78 24Z"
        fill="#7C9070"
        opacity="0.5"
      />
      <path
        d="M24 78 C45 95, 65 95, 78 72 C55 58, 38 62, 24 78Z"
        fill="#7C9070"
        opacity="0.5"
      />
    </svg>

    <!-- Layer 5: Swaying Bottom Corner Flowers -->
    <svg
      viewBox="0 0 180 160"
      class="mulyo-flower-sway absolute bottom-0 left-0 w-36 sm:w-48 h-auto"
    >
      <path d="M10 155 Q 45 95 95 65" fill="none" stroke="#5F6F52" stroke-width="2.5" />
      <circle cx="42" cy="118" r="16" fill="#D8A7B1" opacity="0.85" />
      <circle cx="42" cy="118" r="5" fill="#FAF6EF" />
      <circle cx="78" cy="86" r="13" fill="#D8A7B1" opacity="0.75" />
      <circle cx="78" cy="86" r="4" fill="#FAF6EF" />
      <ellipse cx="26" cy="96" rx="18" ry="8" transform="rotate(-35 26 96)" fill="#7C9070" opacity="0.75" />
      <ellipse cx="64" cy="128" rx="18" ry="8" transform="rotate(20 64 128)" fill="#5F6F52" opacity="0.65" />
    </svg>

    <svg
      viewBox="0 0 180 160"
      class="mulyo-flower-sway absolute bottom-0 right-0 w-36 sm:w-48 h-auto -scale-x-100"
    >
      <path d="M10 155 Q 45 95 95 65" fill="none" stroke="#5F6F52" stroke-width="2.5" />
      <circle cx="42" cy="118" r="16" fill="#D8A7B1" opacity="0.85" />
      <circle cx="42" cy="118" r="5" fill="#FAF6EF" />
      <circle cx="78" cy="86" r="13" fill="#D8A7B1" opacity="0.75" />
      <circle cx="78" cy="86" r="4" fill="#FAF6EF" />
      <ellipse cx="26" cy="96" rx="18" ry="8" transform="rotate(-35 26 96)" fill="#7C9070" opacity="0.75" />
      <ellipse cx="64" cy="128" rx="18" ry="8" transform="rotate(20 64 128)" fill="#5F6F52" opacity="0.65" />
    </svg>

    <!-- Layer 6: Occasional Drifting Falling Leaves (Lightweight, capped at 5) -->
    <template v-if="showFallingLeaves">
      <svg
        v-for="n in 5"
        :key="n"
        viewBox="0 0 24 24"
        class="mulyo-falling-leaf absolute top-0 w-4 h-4 opacity-0"
        :style="{ left: `${15 + n * 16}%` }"
      >
        <path
          d="M12 2 C17 7, 17 15, 12 22 C7 15, 7 7, 12 2Z"
          :fill="n % 2 === 0 ? '#7C9070' : '#D8A7B1'"
          opacity="0.7"
        />
      </svg>
    </template>
  </div>
</template>
