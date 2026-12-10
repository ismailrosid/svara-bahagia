<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { initTimelessFloralAnimations } from '@/design-system/templates/timeless-romance/timeless-romance.animations'
import { TIMELESS_ATMOSPHERE } from '@/design-system/templates/timeless-romance/timeless-romance.assets'

withDefaults(
  defineProps<{
    showPetals?: boolean
  }>(),
  {
    showPetals: true,
  }
)

const layerRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

onMounted(() => {
  if (prefersReducedMotion.value || !layerRef.value) return
  ctx = gsap.context(() => {
    if (layerRef.value) {
      initTimelessFloralAnimations(layerRef.value)
    }
  }, layerRef.value)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div
    ref="layerRef"
    class="absolute inset-0 overflow-hidden pointer-events-none select-none"
    aria-hidden="true"
  >
    <!-- Soft Atmospheric Champagne Lighting -->
    <div
      class="absolute inset-0"
      :style="{ background: TIMELESS_ATMOSPHERE.champagneGlow }"
    />

    <!-- Top-Left Delicate Botanical Rose Sprig -->
    <svg
      viewBox="0 0 240 280"
      class="tr-floral-sway absolute -top-4 -left-4 w-44 sm:w-64 h-auto opacity-80"
    >
      <path
        d="M20 10 C55 65, 85 120, 125 190 M65 75 C105 68, 130 50, 155 25 M50 110 C25 130, 15 160, 22 195"
        fill="none"
        stroke="#869482"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <!-- Layered Blush Rose -->
      <circle cx="92" cy="112" r="22" fill="#F1E2DF" opacity="0.85" />
      <circle cx="92" cy="112" r="14" fill="#C9969D" opacity="0.55" />
      <circle cx="92" cy="112" r="6" fill="#FBF8F4" opacity="0.9" />
      <!-- Secondary Bud -->
      <circle cx="145" cy="36" r="13" fill="#F1E2DF" opacity="0.85" />
      <circle cx="145" cy="36" r="7" fill="#C9969D" opacity="0.6" />
      <!-- Soft Sage Leaves -->
      <ellipse cx="52" cy="70" rx="18" ry="7" transform="rotate(-25 52 70)" fill="#869482" opacity="0.45" />
      <ellipse cx="116" cy="148" rx="16" ry="6" transform="rotate(30 116 148)" fill="#869482" opacity="0.4" />
    </svg>

    <!-- Bottom-Right Delicate Botanical Rose Sprig -->
    <svg
      viewBox="0 0 240 280"
      class="tr-floral-sway absolute -bottom-4 -right-4 w-44 sm:w-64 h-auto opacity-80 rotate-180"
    >
      <path
        d="M20 10 C55 65, 85 120, 125 190 M65 75 C105 68, 130 50, 155 25"
        fill="none"
        stroke="#869482"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <circle cx="92" cy="112" r="22" fill="#F1E2DF" opacity="0.85" />
      <circle cx="92" cy="112" r="14" fill="#C9969D" opacity="0.55" />
      <circle cx="92" cy="112" r="6" fill="#FBF8F4" opacity="0.9" />
      <circle cx="145" cy="36" r="12" fill="#C9969D" opacity="0.45" />
      <ellipse cx="52" cy="70" rx="18" ry="7" transform="rotate(-25 52 70)" fill="#869482" opacity="0.45" />
    </svg>

    <!-- Subtle Floating Blush Petals -->
    <template v-if="showPetals">
      <svg
        v-for="n in 6"
        :key="n"
        viewBox="0 0 24 24"
        class="tr-floating-petal absolute top-0 w-4 h-4 opacity-0"
        :style="{ left: `${10 + n * 14}%` }"
      >
        <path
          d="M12 3 C18 7, 19 16, 12 21 C5 16, 6 7, 12 3Z"
          :fill="n % 2 === 0 ? '#C9969D' : '#F1E2DF'"
          opacity="0.7"
        />
      </svg>
    </template>
  </div>
</template>
