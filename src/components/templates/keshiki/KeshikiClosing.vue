<script setup lang="ts">
import KeshikiEnvironment from './KeshikiEnvironment.vue'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

defineProps<{
  brideNickname: string
  groomNickname: string
  weddingDate: string
}>()
</script>

<template>
  <footer
    class="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden text-center text-[#FBF8F1]"
  >
    <KeshikiEnvironment mode="twilight" />

    <div class="relative z-10 max-w-2xl mx-auto space-y-6 keshiki-reveal">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#E8B7BE]">
        Terima Kasih
      </p>

      <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FBF8F1]">
        {{ brideNickname }} &amp; {{ groomNickname }}
      </h2>

      <div
        class="flex justify-center text-[#E8B7BE]"
        v-html="KESHIKI_ASSETS.botanicalDivider"
      />

      <p class="text-sm sm:text-base leading-relaxed text-[#FBF8F1]/90">
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.
      </p>

      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8B7BE]">
        {{ weddingDate }}
      </p>

      <p class="pt-6 text-[11px] uppercase tracking-[0.24em] text-[#2B2927]/85 font-semibold">
        SVARA BAHAGIA • Keshiki Digital Invitation
      </p>
    </div>
  </footer>
</template>
