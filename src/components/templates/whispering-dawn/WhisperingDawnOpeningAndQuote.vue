<script setup lang="ts">
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  openingSubtitle: string
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#E9D7B9]/30 text-[#59634F]">
    <div class="max-w-3xl mx-auto space-y-12 text-center dawn-reveal">
      <div class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#A39383]">
          Assalamu'alaikum • Salam Hangat
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#59634F]">
          Janji di Cahaya Pertama
        </h2>
        <div
          class="flex justify-center text-[#D9AFA8]"
          v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
        />
        <p class="text-sm sm:text-base leading-relaxed text-[#A39383] max-w-2xl mx-auto">
          {{ openingSubtitle }}
        </p>
      </div>

      <div
        class="rounded-[28px] bg-[#FAF6EF] border border-[#A7B19A]/35 p-7 sm:p-10 shadow-[0_18px_45px_-20px_rgba(89,99,79,0.12)] space-y-5"
      >
        <p
          v-if="quote.arabic"
          dir="rtl"
          class="font-serif text-xl sm:text-2xl leading-loose text-[#59634F]"
        >
          {{ quote.arabic }}
        </p>

        <p class="font-serif italic text-base sm:text-xl leading-relaxed text-[#59634F]">
          {{ quote.translation }}
        </p>

        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9AFA8]">
          — {{ quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
