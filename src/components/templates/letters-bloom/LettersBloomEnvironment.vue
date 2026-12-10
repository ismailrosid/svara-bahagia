<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'
import { initLettersBloomAtmosphereAnimations } from '@/design-system/templates/letters-bloom/lettersBloom.animations'

withDefaults(
  defineProps<{
    mode?: 'ivory' | 'rose'
  }>(),
  {
    mode: 'ivory',
  }
)

const envRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = initLettersBloomAtmosphereAnimations(envRef.value)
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
    <!-- Soft Paper Backdrop -->
    <div
      class="absolute inset-0 transition-colors duration-700"
      :class="
        mode === 'rose'
          ? 'bg-gradient-to-b from-[#5E232B] via-[#8F4D57] to-[#F4ECE3]'
          : 'bg-gradient-to-b from-[#FAF6F0] via-[#F4ECE3] to-[#EFE5DA]'
      "
    />

    <!-- Soft Blush Glow -->
    <div
      class="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-45"
      :class="mode === 'rose' ? 'bg-[#F3D5DE]/35' : 'bg-[#F3D5DE]/50'"
    />

    <!-- Anchored Botanical Sprigs -->
    <div
      class="bloom-sprig-left absolute -bottom-2 -left-2 w-36 sm:w-48 h-40 sm:h-52 opacity-75"
      v-html="LETTERS_BLOOM_ASSETS.botanicalSprig"
    />
    <div
      class="bloom-sprig-right absolute -bottom-2 -right-2 w-36 sm:w-48 h-40 sm:h-52 opacity-75 scale-x-[-1]"
      v-html="LETTERS_BLOOM_ASSETS.botanicalSprig"
    />

    <!-- Drifting Blush Petals -->
    <span
      v-for="n in 6"
      :key="n"
      class="bloom-petal absolute rounded-tl-full rounded-br-full bg-[#C98C96]/55"
      :style="{
        width: `${7 + (n % 3) * 2}px`,
        height: `${5 + (n % 2) * 2}px`,
        top: `${16 + n * 11}%`,
        left: `${12 + ((n * 17) % 76)}%`,
      }"
    />
  </div>
</template>
