<script setup lang="ts">
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  openingSubtitle: string
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EFE4]/75 text-[#2B2927]">
    <div class="max-w-3xl mx-auto space-y-12 text-center keshiki-reveal">
      <div class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#53654C]">
          Assalamu'alaikum • Salam Hangat
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#2B2927]">
          Ketenangan yang Menyatukan Dua Hati
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="KESHIKI_ASSETS.botanicalDivider"
        />
        <p class="text-sm sm:text-base leading-relaxed text-[#736D65] max-w-2xl mx-auto">
          {{ openingSubtitle }}
        </p>
      </div>

      <div
        class="rounded-[28px] bg-[#FBF8F1] border border-[#8FA189]/35 p-7 sm:p-10 shadow-[0_18px_45px_-20px_rgba(43,41,39,0.12)] space-y-5"
      >
        <p
          v-if="quote.arabic"
          dir="rtl"
          class="font-serif text-xl sm:text-2xl leading-loose text-[#2B2927]"
        >
          {{ quote.arabic }}
        </p>

        <p class="font-serif italic text-base sm:text-xl leading-relaxed text-[#2B2927]">
          {{ quote.translation }}
        </p>

        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77363]">
          — {{ quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
