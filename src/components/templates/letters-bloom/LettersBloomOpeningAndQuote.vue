<script setup lang="ts">
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  openingSubtitle: string
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#F4ECE3]/75 text-[#272223]">
    <div class="max-w-3xl mx-auto space-y-12 text-center bloom-reveal">
      <!-- Letter-Inspired Welcome -->
      <div
        class="rounded-[28px] bg-[#FAF6F0] border border-[#C98C96]/35 p-7 sm:p-11 shadow-[0_20px_50px_-22px_rgba(94,35,43,0.14)] space-y-5"
      >
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
          Kepada Sahabat &amp; Keluarga Tersayang
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#272223]">
          Sepucuk Surat Kebahagiaan
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="LETTERS_BLOOM_ASSETS.letterFlourish"
        />
        <p class="text-sm sm:text-base leading-relaxed text-[#7A6B69] max-w-2xl mx-auto">
          {{ openingSubtitle }}
        </p>
      </div>

      <!-- Quote Card -->
      <div
        class="rounded-[28px] bg-[#FAF6F0] border border-[#8FA08B]/35 p-7 sm:p-10 shadow-[0_18px_45px_-20px_rgba(39,34,35,0.12)] space-y-5"
      >
        <p
          v-if="quote.arabic"
          dir="rtl"
          class="font-serif text-xl sm:text-2xl leading-loose text-[#272223]"
        >
          {{ quote.arabic }}
        </p>

        <p class="font-serif italic text-base sm:text-xl leading-relaxed text-[#272223]">
          {{ quote.translation }}
        </p>

        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E232B]">
          — {{ quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
