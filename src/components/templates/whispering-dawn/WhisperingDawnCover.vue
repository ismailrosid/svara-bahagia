<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WhisperingDawnEnvironment from './WhisperingDawnEnvironment.vue'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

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
    class="relative h-[100dvh] w-full overflow-hidden bg-[#FAF6EF] text-[#59634F] flex items-center justify-center px-4 py-6 sm:px-6"
  >
    <WhisperingDawnEnvironment mode="dawn" />

    <!-- Soft Dawn Arch Border -->
    <div
      class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] sm:rounded-[32px] border border-[#D9AFA8]/40"
    />

    <!-- Center Ethereal Composition -->
    <div
      class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4"
    >
      <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#A39383]">
        The First Light • Wedding Of
      </p>

      <!-- Couple Portrait in Soft Floral Arch Frame -->
      <div
        class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#E9D7B9]/75 via-[#FAF6EF] to-[#A7B19A]/45 shadow-[0_20px_50px_-18px_rgba(89,99,79,0.22)]"
      >
        <div class="w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-[#FAF6EF]">
          <img
            :src="portraitUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Botanical Divider -->
      <div class="text-[#D9AFA8]" v-html="WHISPERING_DAWN_ASSETS.dawnDivider" />

      <!-- Couple Names -->
      <div class="space-y-1">
        <h1 class="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#59634F]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#D9AFA8]">&amp;</span>
          {{ groomNickname }}
        </h1>
        <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#A39383]">
          {{ weddingDate }}
        </p>
      </div>

      <!-- Dynamic Guest Name Card -->
      <div
        class="w-full max-w-xs rounded-2xl bg-[#FAF6EF]/88 backdrop-blur-md border border-[#A7B19A]/35 px-4 py-2.5 shadow-xs"
      >
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#A39383]">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p class="font-serif text-base sm:text-lg font-semibold text-[#59634F] mt-0.5 truncate">
          {{ guestName }}
        </p>
      </div>

      <!-- Open Button -->
      <button
        type="button"
        class="group inline-flex items-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-full bg-[#59634F] text-[#FAF6EF] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-[0_14px_30px_-10px_rgba(89,99,79,0.45)] hover:bg-[#A39383] transition-all duration-300 cursor-pointer"
        @click="emit('open')"
      >
        <span>Open Invitation</span>
        <ArrowRight class="w-4 h-4 text-[#E9D7B9] group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
</template>
