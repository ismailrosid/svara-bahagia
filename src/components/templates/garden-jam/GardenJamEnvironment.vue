<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initEnchantedGardenAnimations } from '@/design-system/templates/garden-jam/garden-jam.animations'
import { GARDEN_JAM_ATMOSPHERE } from '@/design-system/templates/garden-jam/garden-jam.assets'

withDefaults(
  defineProps<{
    showPathway?: boolean
    showButterflies?: boolean
    showPetals?: boolean
  }>(),
  {
    showPathway: true,
    showButterflies: true,
    showPetals: true,
  }
)

const envRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !envRef.value) return
  ctx = gsap.context(() => {
    if (envRef.value) {
      initEnchantedGardenAnimations(envRef.value)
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
    <!-- Layer 1: Sunlit Sky & Ambient Glow -->
    <div
      class="absolute inset-0"
      :style="{ background: GARDEN_JAM_ATMOSPHERE.sunlitSky }"
    />

    <!-- Layer 2: Meadow Landscape & Garden Pathway -->
    <svg
      v-if="showPathway"
      viewBox="0 0 1440 360"
      preserveAspectRatio="none"
      class="absolute bottom-0 inset-x-0 w-full h-[34vh] sm:h-[40vh]"
    >
      <path
        d="M0 200 Q 320 120 720 190 T 1440 165 L 1440 360 L 0 360 Z"
        :fill="GARDEN_JAM_ATMOSPHERE.meadowDistant"
      />
      <path
        d="M0 250 Q 420 190 860 255 T 1440 230 L 1440 360 L 0 360 Z"
        :fill="GARDEN_JAM_ATMOSPHERE.meadowMidground"
        opacity="0.85"
      />
      <!-- Curved Garden Pathway -->
      <path
        d="M650 360 Q 700 285 730 235 Q 748 205 765 190 L 795 190 Q 785 215 775 245 Q 765 295 810 360 Z"
        :fill="GARDEN_JAM_ATMOSPHERE.pathwayWarm"
        opacity="0.8"
      />
    </svg>

    <!-- Layer 3: Distant Trees -->
    <svg
      viewBox="0 0 160 260"
      class="gj-tree-distant hidden sm:block absolute bottom-10 left-[12%] w-24 md:w-32 h-auto opacity-45"
    >
      <path d="M80 260 L80 115" stroke="#556B58" stroke-width="5" stroke-linecap="round" />
      <circle cx="80" cy="95" r="44" fill="#8DAE78" />
      <circle cx="54" cy="116" r="32" fill="#789268" />
      <circle cx="106" cy="114" r="32" fill="#8DAE78" />
    </svg>

    <svg
      viewBox="0 0 160 260"
      class="gj-tree-distant hidden sm:block absolute bottom-10 right-[12%] w-24 md:w-32 h-auto opacity-45"
    >
      <path d="M80 260 L80 115" stroke="#556B58" stroke-width="5" stroke-linecap="round" />
      <circle cx="80" cy="95" r="44" fill="#8DAE78" />
      <circle cx="56" cy="118" r="30" fill="#789268" />
      <circle cx="104" cy="115" r="32" fill="#8DAE78" />
    </svg>

    <!-- Layer 4: Lush Foreground Trees (Trunks Stay Firmly Planted, Only Canopy Sways) -->
    <svg
      viewBox="0 0 260 500"
      class="absolute -bottom-4 -left-20 sm:-left-8 w-36 sm:w-64 md:w-72 h-auto opacity-55 sm:opacity-90"
    >
      <path
        d="M85 500 C92 395, 78 290, 108 175 M94 295 C128 258, 158 238, 188 205 M88 250 C58 215, 42 188, 32 155"
        fill="none"
        stroke="#624F43"
        stroke-width="9"
        stroke-linecap="round"
      />
      <g class="gj-canopy-sway">
        <circle cx="110" cy="140" r="70" fill="#8DAE78" opacity="0.88" />
        <circle cx="58" cy="185" r="54" fill="#789268" opacity="0.82" />
        <circle cx="164" cy="195" r="56" fill="#A3BE8C" opacity="0.88" />
        <!-- Butter Yellow, Soft Coral & Dusty Pink Blossoms -->
        <circle cx="132" cy="128" r="9" fill="#F4D37E" opacity="0.9" />
        <circle cx="72" cy="170" r="8" fill="#F09E8C" opacity="0.85" />
        <circle cx="176" cy="188" r="9" fill="#E0A3B0" opacity="0.88" />
      </g>
    </svg>

    <svg
      viewBox="0 0 260 500"
      class="absolute -bottom-4 -right-20 sm:-right-8 w-36 sm:w-64 md:w-72 h-auto opacity-55 sm:opacity-90 -scale-x-100"
    >
      <path
        d="M85 500 C92 395, 78 290, 108 175 M94 295 C128 258, 158 238, 188 205"
        fill="none"
        stroke="#624F43"
        stroke-width="9"
        stroke-linecap="round"
      />
      <g class="gj-canopy-sway">
        <circle cx="110" cy="140" r="70" fill="#8DAE78" opacity="0.88" />
        <circle cx="58" cy="185" r="54" fill="#789268" opacity="0.82" />
        <circle cx="164" cy="195" r="56" fill="#A3BE8C" opacity="0.88" />
        <circle cx="132" cy="128" r="9" fill="#F09E8C" opacity="0.9" />
        <circle cx="72" cy="170" r="8" fill="#F4D37E" opacity="0.85" />
        <circle cx="176" cy="188" r="9" fill="#E0A3B0" opacity="0.88" />
      </g>
    </svg>

    <!-- Layer 5: Wildflower Clusters (Bottom Corners) -->
    <svg
      viewBox="0 0 180 160"
      class="gj-flower-sway absolute bottom-0 left-0 w-32 sm:w-44 h-auto"
    >
      <path d="M12 155 Q 48 92 92 64" fill="none" stroke="#556B58" stroke-width="2.2" />
      <circle cx="44" cy="116" r="14" fill="#F09E8C" opacity="0.9" />
      <circle cx="44" cy="116" r="5" fill="#F4D37E" />
      <circle cx="80" cy="84" r="12" fill="#E0A3B0" opacity="0.85" />
      <circle cx="80" cy="84" r="4" fill="#FBF9F2" />
      <ellipse cx="28" cy="96" rx="16" ry="7" transform="rotate(-35 28 96)" fill="#8DAE78" opacity="0.8" />
    </svg>

    <svg
      viewBox="0 0 180 160"
      class="gj-flower-sway absolute bottom-0 right-0 w-32 sm:w-44 h-auto -scale-x-100"
    >
      <path d="M12 155 Q 48 92 92 64" fill="none" stroke="#556B58" stroke-width="2.2" />
      <circle cx="44" cy="116" r="14" fill="#F4D37E" opacity="0.9" />
      <circle cx="44" cy="116" r="5" fill="#F09E8C" />
      <circle cx="80" cy="84" r="12" fill="#E0A3B0" opacity="0.85" />
      <circle cx="80" cy="84" r="4" fill="#FBF9F2" />
      <ellipse cx="28" cy="96" rx="16" ry="7" transform="rotate(-35 28 96)" fill="#8DAE78" opacity="0.8" />
    </svg>

    <!-- Layer 6: Gliding Butterflies -->
    <template v-if="showButterflies">
      <svg
        viewBox="0 0 40 40"
        class="gj-butterfly absolute top-[22%] left-[18%] w-7 h-7 sm:w-8 sm:h-8 opacity-85"
      >
        <path d="M20 20 C12 8, 2 10, 6 20 C2 28, 12 30, 20 22Z" fill="#F4D37E" />
        <path d="M20 20 C28 8, 38 10, 34 20 C38 28, 28 30, 20 22Z" fill="#F09E8C" />
        <line x1="20" y1="14" x2="20" y2="26" stroke="#213526" stroke-width="1.5" stroke-linecap="round" />
      </svg>

      <svg
        viewBox="0 0 40 40"
        class="gj-butterfly hidden sm:block absolute top-[28%] right-[20%] w-6 h-6 opacity-80"
      >
        <path d="M20 20 C12 8, 2 10, 6 20 C2 28, 12 30, 20 22Z" fill="#E0A3B0" />
        <path d="M20 20 C28 8, 38 10, 34 20 C38 28, 28 30, 20 22Z" fill="#F4D37E" />
        <line x1="20" y1="14" x2="20" y2="26" stroke="#213526" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </template>

    <!-- Layer 7: Subtle Floating Petals -->
    <template v-if="showPetals">
      <svg
        v-for="n in 5"
        :key="n"
        viewBox="0 0 24 24"
        class="gj-petal absolute top-0 w-3.5 h-3.5 opacity-0"
        :style="{ left: `${14 + n * 15}%` }"
      >
        <path
          d="M12 2 C17 7, 17 15, 12 22 C7 15, 7 7, 12 2Z"
          :fill="n % 3 === 0 ? '#F4D37E' : n % 2 === 0 ? '#F09E8C' : '#E0A3B0'"
          opacity="0.75"
        />
      </svg>
    </template>
  </div>
</template>
