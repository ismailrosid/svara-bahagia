<script setup lang="ts">
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  openingSubtitle: string
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#EFE9DD]/65 text-[#23201D]">
    <div class="max-w-3xl mx-auto space-y-12 text-center bali-reveal">
      <!-- Welcoming Message -->
      <div class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B85A3A]">
          Om Swastiastu • Salam Hangat
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#23201D]">
          Merayakan Cinta di Tanah Dewata
        </h2>
        <div
          class="flex justify-center text-[#C49A45]"
          v-html="RUPA_BALI_ASSETS.ornamentalDivider"
        />
        <p class="text-sm sm:text-base leading-relaxed text-[#5C4636] max-w-2xl mx-auto">
          {{ openingSubtitle }}
        </p>
      </div>

      <!-- Dynamic Quote Card -->
      <div
        class="rounded-[28px] bg-[#FAF6EE] border border-[#C49A45]/40 p-7 sm:p-10 shadow-[0_20px_50px_-20px_rgba(35,32,29,0.16)] space-y-5"
      >
        <p
          v-if="quote.arabic"
          dir="rtl"
          class="font-serif text-xl sm:text-2xl leading-loose text-[#23201D]"
        >
          {{ quote.arabic }}
        </p>

        <p class="font-serif italic text-base sm:text-xl leading-relaxed text-[#23201D]">
          {{ quote.translation }}
        </p>

        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85A3A]">
          — {{ quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
