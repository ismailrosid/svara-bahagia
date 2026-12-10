<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="agwk-intro" class="py-18 sm:py-24 px-5 sm:px-8 bg-[#F1EBE0]">
    <div class="max-w-4xl mx-auto space-y-14 text-center">
      <div class="agwk-reveal space-y-3">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#68735B]">
          Sebuah Taman Kenangan
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#382F27] italic">
          “In the garden of memory, love never fades.”
        </h2>
        <p class="text-sm sm:text-base text-[#6D5D4E] max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <div class="agwk-reveal relative rounded-[28px] bg-[#F9F6EE] border border-[#8D9B84]/35 px-6 py-10 sm:px-12 sm:py-12 shadow-xs space-y-5">
        <div class="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#6D5D4E]/15" />
        <p
          dir="rtl"
          lang="ar"
          class="relative text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#382F27] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="relative w-12 h-px bg-[#C28473] mx-auto" />
        <p class="relative text-sm sm:text-base text-[#6D5D4E] italic leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="relative text-xs font-semibold uppercase tracking-[0.24em] text-[#68735B]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
