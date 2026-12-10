<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'
import { initWhisperingDawnAtmosphereAnimations } from '@/design-system/templates/whispering-dawn/whisperingDawn.animations'

withDefaults(
  defineProps<{
    mode?: 'dawn' | 'dusk'
  }>(),
  {
    mode: 'dawn',
  }
)

const envRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = initWhisperingDawnAtmosphereAnimations(envRef.value)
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
    <!-- Layer 1: Sunrise Sky Backdrop -->
    <div
      class="absolute inset-0 transition-colors duration-700"
      :class="
        mode === 'dusk'
          ? 'bg-gradient-to-b from-[#59634F] via-[#A39383] to-[#FAF6EF]'
          : 'bg-gradient-to-b from-[#EBC9B8]/45 via-[#FAF6EF] to-[#E9D7B9]/35'
      "
    />

    <!-- Layer 2: Soft Sunrise Halo -->
    <div
      class="dawn-sun-glow absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full blur-3xl opacity-60"
      :class="
        mode === 'dusk'
          ? 'bg-gradient-to-b from-[#E9D7B9]/55 via-[#D9AFA8]/35 to-transparent'
          : 'bg-gradient-to-b from-[#E9D7B9]/65 via-[#EBC9B8]/45 to-transparent'
      "
    />

    <!-- Layer 3: Drifting Morning Mist -->
    <div
      class="dawn-mist-1 absolute top-1/3 -left-20 w-[440px] h-32 rounded-full blur-3xl opacity-45 bg-[#FAF6EF]"
    />
    <div
      class="dawn-mist-2 absolute bottom-1/4 -right-20 w-[420px] h-36 rounded-full blur-3xl opacity-40 bg-[#C7CEBC]/50"
    />

    <!-- Layer 4: Anchored Botanical Garden Foliage -->
    <div
      class="dawn-foliage-left absolute -bottom-2 -left-2 w-36 sm:w-52 h-40 sm:h-56 opacity-80"
      v-html="WHISPERING_DAWN_ASSETS.gardenFoliage"
    />
    <div
      class="dawn-foliage-right absolute -bottom-2 -right-2 w-36 sm:w-52 h-40 sm:h-56 opacity-80 scale-x-[-1]"
      v-html="WHISPERING_DAWN_ASSETS.gardenFoliage"
    />

    <!-- Layer 5: Morning Dewdrop Sparkles -->
    <span
      v-for="n in 6"
      :key="n"
      class="dawn-dew absolute rounded-full bg-[#FAF6EF] shadow-[0_0_8px_rgba(233,215,185,0.9)]"
      :style="{
        width: `${4 + (n % 2) * 2}px`,
        height: `${4 + (n % 2) * 2}px`,
        top: `${16 + n * 11}%`,
        left: `${14 + ((n * 17) % 72)}%`,
      }"
    />
  </div>
</template>
