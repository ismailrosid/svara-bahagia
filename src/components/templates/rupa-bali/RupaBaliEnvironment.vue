<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'
import { initRupaBaliAtmosphereAnimations } from '@/design-system/templates/rupa-bali/rupaBali.animations'

withDefaults(
  defineProps<{
    mode?: 'morning' | 'sunset'
  }>(),
  {
    mode: 'morning',
  }
)

const envRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = initRupaBaliAtmosphereAnimations(envRef.value)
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
    <!-- Layer 1: Tropical Sunlight & Sky Atmosphere -->
    <div
      class="absolute inset-0 transition-colors duration-700"
      :class="
        mode === 'sunset'
          ? 'bg-gradient-to-b from-[#2E221D] via-[#7A4430] to-[#FAF6EE]'
          : 'bg-gradient-to-b from-[#EFE9DD] via-[#FAF6EE] to-[#F7F1E5]'
      "
    />

    <!-- Warm Sunbeam Halo -->
    <div
      class="bali-sunlight-glow absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full blur-3xl opacity-55"
      :class="
        mode === 'sunset'
          ? 'bg-gradient-to-b from-[#C49A45]/45 via-[#B85A3A]/30 to-transparent'
          : 'bg-gradient-to-b from-[#C49A45]/25 via-[#FAF6EE]/60 to-transparent'
      "
    />

    <!-- Layer 2: Candi Bentar Architectural Silhouettes -->
    <div
      class="absolute bottom-0 left-0 w-28 sm:w-44 md:w-56 h-[68%] opacity-75 transition-opacity"
      :class="mode === 'sunset' ? 'text-[#FAF6EE]/40' : 'text-[#5C4636]/55'"
      v-html="RUPA_BALI_ASSETS.candiBentarLeft"
    />
    <div
      class="absolute bottom-0 right-0 w-28 sm:w-44 md:w-56 h-[68%] opacity-75 transition-opacity"
      :class="mode === 'sunset' ? 'text-[#FAF6EE]/40' : 'text-[#5C4636]/55'"
      v-html="RUPA_BALI_ASSETS.candiBentarRight"
    />

    <!-- Layer 3: Stone Terrace Base -->
    <div
      class="absolute bottom-0 inset-x-0 h-16 sm:h-24 bg-gradient-to-t"
      :class="
        mode === 'sunset'
          ? 'from-[#23201D]/25 to-transparent'
          : 'from-[#EFE9DD]/85 to-transparent'
      "
    />

    <!-- Layer 4: Anchored Tropical Palm & Foliage Silhouettes (Never Tip Over) -->
    <svg
      viewBox="0 0 180 220"
      fill="none"
      class="bali-tropical-sway-left absolute -bottom-2 -left-4 w-36 sm:w-48 h-auto text-[#4F7254]/30"
    >
      <path
        d="M12 220C18 165 44 124 98 88C66 120 48 164 42 220H12Z"
        fill="currentColor"
      />
      <path
        d="M8 220C28 156 68 106 142 74C96 108 66 154 50 220H8Z"
        fill="currentColor"
        fill-opacity="0.7"
      />
      <path
        d="M20 220C48 176 88 152 146 144C98 162 62 184 42 220H20Z"
        fill="currentColor"
        fill-opacity="0.55"
      />
    </svg>

    <svg
      viewBox="0 0 180 220"
      fill="none"
      class="bali-tropical-sway-right absolute -bottom-2 -right-4 w-36 sm:w-48 h-auto text-[#4F7254]/30"
    >
      <path
        d="M168 220C162 165 136 124 82 88C114 120 132 164 138 220H168Z"
        fill="currentColor"
      />
      <path
        d="M172 220C152 156 112 106 38 74C84 108 114 154 130 220H172Z"
        fill="currentColor"
        fill-opacity="0.7"
      />
      <path
        d="M160 220C132 176 92 152 34 144C82 162 118 184 138 220H160Z"
        fill="currentColor"
        fill-opacity="0.55"
      />
    </svg>

    <!-- Layer 5: Floating Golden Sunlight Motes -->
    <span
      v-for="n in 6"
      :key="n"
      class="bali-mote absolute rounded-full bg-[#C49A45]/45 blur-[1px]"
      :style="{
        width: `${4 + (n % 3) * 2}px`,
        height: `${4 + (n % 3) * 2}px`,
        top: `${18 + n * 11}%`,
        left: `${12 + ((n * 17) % 76)}%`,
      }"
    />
  </div>
</template>
