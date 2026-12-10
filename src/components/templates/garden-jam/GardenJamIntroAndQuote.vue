<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="gj-intro" class="py-18 sm:py-24 px-5 sm:px-8 bg-[#F2F5EC]">
    <div class="max-w-4xl mx-auto space-y-12 text-center">
      <div class="gj-reveal space-y-3">
        <span class="inline-block px-4 py-1 rounded-full bg-[#F4D37E]/45 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#213526]">
          Dengan Penuh Suka Cita
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#213526] italic">
          “Love blooms where joy is planted.”
        </h2>
        <p class="text-sm sm:text-base text-[#556B58] max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <div class="gj-reveal rounded-[32px] bg-[#FBF9F2] border border-[#8DAE78]/35 px-6 py-10 sm:px-12 sm:py-12 shadow-xs space-y-5">
        <p
          dir="rtl"
          lang="ar"
          class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#213526] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="w-14 h-1 rounded-full bg-[#F09E8C]/70 mx-auto" />
        <p class="text-sm sm:text-base text-[#556B58] italic leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#789268]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
