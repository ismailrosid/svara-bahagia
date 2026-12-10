<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="tr-intro" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F6EFE8]">
    <div class="max-w-4xl mx-auto space-y-14 text-center">
      <!-- Wedding Introduction -->
      <div class="tr-reveal space-y-4">
        <p class="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#869482]">
          Dengan Penuh Syukur
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#342622] italic leading-snug">
          “Two hearts, one timeless promise.”
        </h2>
        <p class="text-sm sm:text-base text-[#8A7872] max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <!-- Quran Verse Stationery Card -->
      <div
        class="tr-reveal relative rounded-[28px] bg-[#FBF8F4] border border-[#C8B098]/45 px-6 py-10 sm:px-12 sm:py-14 shadow-xs space-y-6"
      >
        <div class="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#C9969D]/20" />
        <p
          dir="rtl"
          lang="ar"
          class="relative text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#342622] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="relative w-14 h-px bg-[#C9969D] mx-auto" />
        <p class="relative text-sm sm:text-base text-[#8A7872] italic leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="relative text-xs font-semibold uppercase tracking-[0.26em] text-[#869482]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
