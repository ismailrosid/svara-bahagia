<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="tegel-intro" class="py-18 sm:py-24 px-5 sm:px-8 bg-[#1F565E] text-[#FAF4E8]">
    <div class="max-w-4xl mx-auto space-y-12 text-center">
      <div class="tegel-reveal space-y-3">
        <span class="inline-block px-4 py-1 rounded-full bg-[#DFA943] text-[#3B2922] text-[10px] font-bold uppercase tracking-[0.26em]">
          Salam Hangat
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#FAF4E8]">
          Mozaik Cinta &amp; Kebersamaan
        </h2>
        <p class="text-sm sm:text-base text-[#FAF4E8]/85 max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <div class="tegel-reveal rounded-[28px] bg-[#FAF4E8] text-[#3B2922] border-4 border-[#DFA943] px-6 py-10 sm:px-12 sm:py-12 shadow-lg space-y-5">
        <p
          dir="rtl"
          lang="ar"
          class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#3B2922] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="w-14 h-1 rounded-full bg-[#C86446] mx-auto" />
        <p class="text-sm sm:text-base text-[#6B5449] italic leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#1F565E]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
