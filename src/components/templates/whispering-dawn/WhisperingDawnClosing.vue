<script setup lang="ts">
import WhisperingDawnEnvironment from './WhisperingDawnEnvironment.vue'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

defineProps<{
  brideNickname: string
  groomNickname: string
  weddingDate: string
}>()
</script>

<template>
  <footer
    class="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden text-center text-[#FAF6EF]"
  >
    <WhisperingDawnEnvironment mode="dusk" />

    <div class="relative z-10 max-w-2xl mx-auto space-y-6 dawn-reveal">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#E9D7B9]">
        Terima Kasih
      </p>

      <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6EF]">
        {{ brideNickname }} &amp; {{ groomNickname }}
      </h2>

      <div
        class="flex justify-center text-[#E9D7B9]"
        v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
      />

      <p class="text-sm sm:text-base leading-relaxed text-[#FAF6EF]/90">
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.
      </p>

      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#E9D7B9]">
        {{ weddingDate }}
      </p>

      <p class="pt-6 text-[11px] uppercase tracking-[0.24em] text-[#59634F]/85 font-semibold">
        SVARA BAHAGIA • Whispering Dawn Digital Invitation
      </p>
    </div>
  </footer>
</template>
