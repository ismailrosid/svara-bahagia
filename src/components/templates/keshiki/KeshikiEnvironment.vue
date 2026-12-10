<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'
import { initKeshikiAtmosphereAnimations } from '@/design-system/templates/keshiki/keshiki.animations'

withDefaults(
  defineProps<{
    mode?: 'spring' | 'twilight'
  }>(),
  {
    mode: 'spring',
  }
)

const envRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = initKeshikiAtmosphereAnimations(envRef.value)
})

onUnmounted(() => {
  cleanup()
})
</script>

<template>
  <div
    ref="envRef"
    class="pointer-events-none absolute inset-0 overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Layer 1: Sky & Rice Paper Atmosphere -->
    <div
      class="absolute inset-0 transition-colors duration-700"
      :class="
        mode === 'twilight'
          ? 'bg-gradient-to-b from-[#3A3538] via-[#7A646B] to-[#F4EFE4]'
          : 'bg-gradient-to-b from-[#F4EFE4] via-[#FBF8F1] to-[#EFE8DB]'
      "
    />

    <!-- Layer 2: Soft Atmospheric Mist -->
    <div
      class="keshiki-mist-drift absolute top-1/4 -left-16 w-[440px] h-44 rounded-full blur-3xl opacity-45"
      :class="mode === 'twilight' ? 'bg-[#E8B7BE]/30' : 'bg-[#8FA189]/18'"
    />

    <!-- Layer 3: Distant Mountain Horizon -->
    <div
      class="absolute bottom-12 sm:bottom-16 inset-x-0 h-44 sm:h-64"
      :class="mode === 'twilight' ? 'text-[#2B2927]/55' : 'text-[#53654C]'"
      v-html="KESHIKI_ASSETS.distantHorizon"
    />

    <!-- Layer 4: Calm Reflective Water Band -->
    <div
      class="keshiki-water-shimmer absolute bottom-0 inset-x-0 h-14 sm:h-20 bg-gradient-to-t"
      :class="
        mode === 'twilight'
          ? 'from-[#2B2927]/30 via-[#8FA189]/15 to-transparent'
          : 'from-[#8FA189]/22 via-[#FBF8F1]/40 to-transparent'
      "
    />

    <!-- Layer 5: Anchored Flowering Branches (Top Left & Top Right) -->
    <svg
      viewBox="0 0 260 180"
      fill="none"
      class="keshiki-branch-left absolute -top-2 -left-2 w-44 sm:w-64 h-auto text-[#53654C]/45"
    >
      <path
        d="M0 18C52 34 94 58 148 106M78 48C104 34 128 32 158 36M44 32C62 64 74 88 86 118"
        stroke="#5C4D42"
        stroke-opacity="0.45"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <circle cx="96" cy="40" r="6" fill="#E8B7BE" fill-opacity="0.8" />
      <circle cx="128" cy="34" r="5" fill="#E8B7BE" fill-opacity="0.7" />
      <circle cx="154" cy="38" r="4.5" fill="#C98C96" fill-opacity="0.65" />
      <circle cx="144" cy="102" r="5.5" fill="#E8B7BE" fill-opacity="0.8" />
      <circle cx="84" cy="112" r="5" fill="#E8B7BE" fill-opacity="0.7" />
      <circle cx="64" cy="70" r="4" fill="#8FA189" fill-opacity="0.55" />
    </svg>

    <svg
      viewBox="0 0 260 180"
      fill="none"
      class="keshiki-branch-right absolute -top-2 -right-2 w-44 sm:w-64 h-auto text-[#53654C]/45"
    >
      <path
        d="M260 22C206 38 164 62 112 108M182 52C156 38 132 36 102 40M216 36C198 68 186 92 174 122"
        stroke="#5C4D42"
        stroke-opacity="0.45"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <circle cx="164" cy="44" r="6" fill="#E8B7BE" fill-opacity="0.8" />
      <circle cx="132" cy="38" r="5" fill="#E8B7BE" fill-opacity="0.7" />
      <circle cx="106" cy="42" r="4.5" fill="#C98C96" fill-opacity="0.65" />
      <circle cx="116" cy="104" r="5.5" fill="#E8B7BE" fill-opacity="0.8" />
      <circle cx="176" cy="116" r="5" fill="#E8B7BE" fill-opacity="0.7" />
      <circle cx="196" cy="74" r="4" fill="#8FA189" fill-opacity="0.55" />
    </svg>

    <!-- Layer 6: Delicate Drifting Petals -->
    <span
      v-for="n in 6"
      :key="n"
      class="keshiki-petal absolute rounded-tl-full rounded-br-full bg-[#E8B7BE]/75"
      :style="{
        width: `${7 + (n % 3) * 2}px`,
        height: `${5 + (n % 2) * 2}px`,
        top: `${14 + n * 10}%`,
        left: `${10 + ((n * 19) % 80)}%`,
      }"
    />
  </div>
</template>
