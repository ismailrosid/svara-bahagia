<script setup lang="ts">
import LettersBloomEnvironment from './LettersBloomEnvironment.vue'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'

defineProps<{
  brideNickname: string
  groomNickname: string
  weddingDate: string
}>()
</script>

<template>
  <footer
    class="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden text-center text-[#FAF6F0]"
  >
    <LettersBloomEnvironment mode="rose" />

    <div class="relative z-10 max-w-2xl mx-auto space-y-6 bloom-reveal">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#F3D5DE]">
        Dengan Penuh Cinta &amp; Syukur
      </p>

      <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6F0]">
        {{ brideNickname }} &amp; {{ groomNickname }}
      </h2>

      <div
        class="flex justify-center text-[#F3D5DE]"
        v-html="LETTERS_BLOOM_ASSETS.letterFlourish"
      />

      <p class="text-sm sm:text-base leading-relaxed text-[#FAF6F0]/90">
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.
      </p>

      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#F3D5DE]">
        {{ weddingDate }}
      </p>

      <p class="pt-6 text-[11px] uppercase tracking-[0.24em] text-[#272223]/85 font-semibold">
        SVARA BAHAGIA • Letters in Bloom Digital Invitation
      </p>
    </div>
  </footer>
</template>
