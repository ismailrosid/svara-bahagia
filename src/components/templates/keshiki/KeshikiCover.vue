<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import KeshikiEnvironment from './KeshikiEnvironment.vue'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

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
    class="relative h-[100dvh] w-full overflow-hidden bg-[#FBF8F1] text-[#2B2927] flex items-center justify-center px-4 py-6 sm:px-6"
  >
    <KeshikiEnvironment mode="spring" />

    <!-- Subtle Washi Paper Border -->
    <div
      class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] sm:rounded-[32px] border border-[#8FA189]/30"
    />

    <!-- Center Editorial Composition -->
    <div
      class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4"
    >
      <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#53654C]">
        The Wedding Celebration Of
      </p>

      <!-- Couple Portrait in Soft Oval Garden Frame -->
      <div
        class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-full p-1.5 bg-gradient-to-b from-[#E8B7BE]/70 via-[#F4EFE4] to-[#8FA189]/55 shadow-[0_20px_50px_-18px_rgba(43,41,39,0.22)]"
      >
        <div class="w-full h-full rounded-full overflow-hidden bg-[#F4EFE4]">
          <img
            :src="portraitUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Botanical Divider -->
      <div class="text-[#C98C96]" v-html="KESHIKI_ASSETS.botanicalDivider" />

      <!-- Couple Names -->
      <div class="space-y-1">
        <h1 class="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#2B2927]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#C98C96]">&amp;</span>
          {{ groomNickname }}
        </h1>
        <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#736D65]">
          {{ weddingDate }}
        </p>
      </div>

      <!-- Dynamic Guest Name Card -->
      <div
        class="w-full max-w-xs rounded-2xl bg-[#FBF8F1]/88 backdrop-blur-md border border-[#8FA189]/35 px-4 py-2.5 shadow-xs"
      >
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#736D65]">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p class="font-serif text-base sm:text-lg font-semibold text-[#2B2927] mt-0.5 truncate">
          {{ guestName }}
        </p>
      </div>

      <!-- Open Button -->
      <button
        type="button"
        class="group inline-flex items-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-full bg-[#2B2927] text-[#FBF8F1] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-[0_14px_30px_-10px_rgba(43,41,39,0.45)] hover:bg-[#53654C] transition-all duration-300 cursor-pointer"
        @click="emit('open')"
      >
        <span>Open Our Story</span>
        <ArrowRight class="w-4 h-4 text-[#E8B7BE] group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
</template>
