<script setup lang="ts">
import RupaBaliEnvironment from './RupaBaliEnvironment.vue'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'

defineProps<{
  brideNickname: string
  groomNickname: string
  weddingDate: string
}>()
</script>

<template>
  <footer
    class="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden text-center text-[#FAF6EE]"
  >
    <RupaBaliEnvironment mode="sunset" />

    <div class="relative z-10 max-w-2xl mx-auto space-y-6 bali-reveal">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A45]">
        Matur Suksma • Terima Kasih
      </p>

      <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6EE]">
        {{ brideNickname }} &amp; {{ groomNickname }}
      </h2>

      <div
        class="flex justify-center text-[#C49A45]"
        v-html="RUPA_BALI_ASSETS.ornamentalDivider"
      />

      <p class="text-sm sm:text-base leading-relaxed text-[#FAF6EE]/90">
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.
      </p>

      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#C49A45]">
        {{ weddingDate }}
      </p>

      <p class="pt-6 text-[11px] uppercase tracking-[0.24em] text-[#23201D]/80 font-semibold">
        SVARA BAHAGIA • Rupa Bali Digital Invitation
      </p>
    </div>
  </footer>
</template>
