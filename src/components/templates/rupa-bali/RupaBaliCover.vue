<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import RupaBaliEnvironment from './RupaBaliEnvironment.vue'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  guestName: string
  portraitUrl: string
}>()

const emit = defineEmits<{
  open: []
}>()
</script>

<template>
  <section
    class="relative h-[100dvh] w-full overflow-hidden bg-[#FAF6EE] text-[#23201D] flex items-center justify-center px-4 py-6 sm:px-6"
  >
    <RupaBaliEnvironment mode="morning" />

    <!-- Subtle Carved Outer Frame -->
    <div
      class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] sm:rounded-[32px] border border-[#C49A45]/35"
    />

    <!-- Center Architectural Invitation Card -->
    <div
      class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4"
    >
      <p
        class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#6F6B64]"
      >
        The Balinese Wedding Of
      </p>

      <!-- Couple Portrait in Balinese Arch Frame -->
      <div
        class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#C49A45]/55 via-[#5C4636]/25 to-[#B85A3A]/45 shadow-[0_20px_50px_-15px_rgba(35,32,29,0.28)]"
      >
        <div class="w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-[#EFE9DD]">
          <img
            :src="portraitUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Divider -->
      <div class="text-[#C49A45]" v-html="RUPA_BALI_ASSETS.ornamentalDivider" />

      <!-- Couple Names -->
      <div class="space-y-1">
        <h1 class="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#23201D]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#B85A3A]">&amp;</span>
          {{ groomNickname }}
        </h1>
        <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#6F6B64]">
          {{ weddingDate }}
        </p>
      </div>

      <!-- Dynamic Guest Name Card -->
      <div
        class="w-full max-w-xs rounded-2xl bg-[#FAF6EE]/90 backdrop-blur-md border border-[#C49A45]/35 px-4 py-2.5 shadow-sm"
      >
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#6F6B64]">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p class="font-serif text-base sm:text-lg font-semibold text-[#23201D] mt-0.5 truncate">
          {{ guestName }}
        </p>
      </div>

      <!-- Open Button -->
      <button
        type="button"
        class="group inline-flex items-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-full bg-[#23201D] text-[#FAF6EE] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-[0_14px_30px_-10px_rgba(35,32,29,0.5)] hover:bg-[#5C4636] transition-all duration-300 cursor-pointer"
        @click="emit('open')"
      >
        <span>Enter Our Celebration</span>
        <ArrowRight class="w-4 h-4 text-[#C49A45] group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
</template>
