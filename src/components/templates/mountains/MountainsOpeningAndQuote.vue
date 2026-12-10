<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="mt-intro" class="py-18 sm:py-24 px-5 sm:px-8 bg-[#ECEEEB]">
    <div class="max-w-4xl mx-auto space-y-14 text-center">
      <div class="mt-reveal space-y-3">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#647056]">
          Alpine Welcome
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#2B3E31] italic">
          “Above the mist, two paths become one.”
        </h2>
        <p class="text-sm sm:text-base text-[#767C7A] max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <div class="mt-reveal rounded-[28px] bg-[#FAF8F3] border border-[#7F917B]/30 px-6 py-10 sm:px-12 sm:py-12 shadow-xs space-y-5">
        <p
          dir="rtl"
          lang="ar"
          class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#2B3E31] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="w-12 h-px bg-[#CFA6AB] mx-auto" />
        <p class="text-sm sm:text-base text-[#767C7A] italic leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#647056]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
