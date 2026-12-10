<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  openingSubtitle: string
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F1EEE7] text-[#171717]">
    <div class="max-w-4xl mx-auto space-y-14 seomra-reveal">
      <!-- Minimalist Opening Message -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[#DED7CC] pb-12">
        <div class="md:col-span-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#75685D]">
            01 • Kata Pembuka
          </p>
        </div>
        <div class="md:col-span-8 space-y-4">
          <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#171717]">
            Ruang Baru untuk Dua Cerita
          </h2>
          <p class="text-sm sm:text-base leading-relaxed text-[#75685D]">
            {{ openingSubtitle }}
          </p>
        </div>
      </div>

      <!-- Quran Verse / Quote -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div class="md:col-span-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#75685D]">
            02 • Kutipan Suci
          </p>
        </div>
        <div class="md:col-span-8 space-y-5">
          <p
            v-if="quote.arabic"
            dir="rtl"
            class="font-serif text-xl sm:text-2xl leading-loose text-[#171717]"
          >
            {{ quote.arabic }}
          </p>
          <p class="font-serif italic text-lg sm:text-xl leading-relaxed text-[#292929]">
            {{ quote.translation }}
          </p>
          <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">
            — {{ quote.reference }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
