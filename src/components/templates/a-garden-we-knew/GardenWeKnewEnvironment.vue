<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initNostalgicGardenAnimations } from '@/design-system/templates/a-garden-we-knew/agwk.animations'
import { AGWK_ATMOSPHERE } from '@/design-system/templates/a-garden-we-knew/agwk.assets'

withDefaults(
  defineProps<{
    showScenery?: boolean
    showPetals?: boolean
  }>(),
  {
    showScenery: true,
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
      initNostalgicGardenAnimations(envRef.value)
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
    <!-- Layer 1: Nostalgic Warm Ivory Sky & Sunlight Glow -->
    <div
      class="absolute inset-0"
      :style="{ background: AGWK_ATMOSPHERE.nostalgicSky }"
    />

    <!-- Soft Diagonal Sunlight Shafts -->
    <div
      class="absolute -top-24 left-1/4 w-[420px] h-[680px] rotate-[24deg] bg-gradient-to-b from-white/35 via-[#F1EBE0]/15 to-transparent blur-2xl opacity-70"
    />

    <!-- Layer 2: Distant Old Garden Vegetation -->
    <svg
      v-if="showScenery"
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      class="absolute bottom-0 inset-x-0 w-full h-[30vh] sm:h-[36vh] opacity-80"
    >
      <path
        d="M0 210 Q 340 135 740 200 T 1440 175 L 1440 340 L 0 340 Z"
        :fill="AGWK_ATMOSPHERE.distantTreeline"
      />
      <path
        d="M0 265 Q 420 205 880 260 T 1440 240 L 1440 340 L 0 340 Z"
        :fill="AGWK_ATMOSPHERE.midgroundGarden"
        opacity="0.75"
      />
    </svg>

    <!-- Layer 3: Overhanging Vintage Botanical Branches (Anchored at Top Corners) -->
    <svg
      viewBox="0 0 260 220"
      class="agwk-branch-sway absolute -top-2 -left-4 w-44 sm:w-64 h-auto opacity-75"
    >
      <path
        d="M0 15 Q 85 35 190 115 M55 34 Q 95 18 140 26 M85 52 Q 68 95 82 140"
        fill="none"
        stroke="#6D5D4E"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <ellipse cx="122" cy="24" rx="16" ry="6" transform="rotate(-12 122 24)" fill="#8D9B84" opacity="0.7" />
      <ellipse cx="154" cy="82" rx="18" ry="7" transform="rotate(28 154 82)" fill="#68735B" opacity="0.65" />
      <ellipse cx="82" cy="122" rx="16" ry="6" transform="rotate(75 82 122)" fill="#8D9B84" opacity="0.65" />
      <circle cx="188" cy="114" r="9" fill="#C59B9B" opacity="0.8" />
      <circle cx="188" cy="114" r="3" fill="#F9F6EE" />
    </svg>

    <svg
      viewBox="0 0 260 220"
      class="agwk-branch-sway absolute -top-2 -right-4 w-44 sm:w-64 h-auto opacity-75 -scale-x-100"
    >
      <path
        d="M0 15 Q 85 35 190 115 M55 34 Q 95 18 140 26 M85 52 Q 68 95 82 140"
        fill="none"
        stroke="#6D5D4E"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <ellipse cx="122" cy="24" rx="16" ry="6" transform="rotate(-12 122 24)" fill="#8D9B84" opacity="0.7" />
      <ellipse cx="154" cy="82" rx="18" ry="7" transform="rotate(28 154 82)" fill="#68735B" opacity="0.65" />
      <ellipse cx="82" cy="122" rx="16" ry="6" transform="rotate(75 82 122)" fill="#8D9B84" opacity="0.65" />
      <circle cx="188" cy="114" r="9" fill="#C28473" opacity="0.75" />
      <circle cx="188" cy="114" r="3" fill="#F9F6EE" />
    </svg>

    <!-- Layer 4: Delicate Wildflowers (Anchored at Bottom Corners) -->
    <svg
      viewBox="0 0 180 170"
      class="agwk-wildflower-sway absolute bottom-0 left-0 w-32 sm:w-44 h-auto opacity-80"
    >
      <path d="M18 170 Q 42 105 78 65 M42 170 Q 64 120 105 95" fill="none" stroke="#4B5641" stroke-width="1.8" />
      <circle cx="78" cy="65" r="11" fill="#C59B9B" opacity="0.85" />
      <circle cx="78" cy="65" r="3.5" fill="#F9F6EE" />
      <circle cx="105" cy="95" r="9" fill="#C28473" opacity="0.75" />
      <circle cx="105" cy="95" r="3" fill="#F9F6EE" />
      <ellipse cx="42" cy="118" rx="14" ry="5" transform="rotate(-35 42 118)" fill="#68735B" opacity="0.65" />
    </svg>

    <svg
      viewBox="0 0 180 170"
      class="agwk-wildflower-sway absolute bottom-0 right-0 w-32 sm:w-44 h-auto opacity-80 -scale-x-100"
    >
      <path d="M18 170 Q 42 105 78 65 M42 170 Q 64 120 105 95" fill="none" stroke="#4B5641" stroke-width="1.8" />
      <circle cx="78" cy="65" r="11" fill="#C59B9B" opacity="0.85" />
      <circle cx="78" cy="65" r="3.5" fill="#F9F6EE" />
      <circle cx="105" cy="95" r="9" fill="#C28473" opacity="0.75" />
      <circle cx="105" cy="95" r="3" fill="#F9F6EE" />
      <ellipse cx="42" cy="118" rx="14" ry="5" transform="rotate(-35 42 118)" fill="#68735B" opacity="0.65" />
    </svg>

    <!-- Layer 5: Drifting Nostalgic Petals -->
    <template v-if="showPetals">
      <svg
        v-for="n in 5"
        :key="n"
        viewBox="0 0 24 24"
        class="agwk-petal-drift absolute top-0 w-3.5 h-3.5 opacity-0"
        :style="{ left: `${14 + n * 15}%` }"
      >
        <path
          d="M12 3 C17 7, 17 15, 12 21 C7 15, 7 7, 12 3Z"
          :fill="n % 2 === 0 ? '#C59B9B' : '#C28473'"
          opacity="0.7"
        />
      </svg>
    </template>
  </div>
</template>
