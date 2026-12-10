<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="bolon-intro" class="py-18 sm:py-24 px-5 sm:px-8 bg-[#F2EAD9]">
    <div class="max-w-4xl mx-auto space-y-12 text-center">
      <div class="bolon-reveal space-y-3">
        <span class="inline-block px-4 py-1 rounded-lg bg-[#7A1E24] text-[#FAF6EE] text-[10px] font-semibold uppercase tracking-[0.26em]">
          Horas &amp; Salam Sejahtera
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Menyatukan Dua Keluarga dalam Kasih &amp; Adat
        </h2>
        <p class="text-sm sm:text-base text-[#5C4033] max-w-2xl mx-auto leading-relaxed">
          {{ invitation.opening_subtitle }}
        </p>
      </div>

      <div class="bolon-reveal relative rounded-2xl bg-[#FAF6EE] border-2 border-[#C49A45]/50 px-6 py-10 sm:px-12 sm:py-12 shadow-xs space-y-5">
        <div class="pointer-events-none absolute inset-2 rounded-xl border border-[#7A1E24]/20" />
        <p class="relative text-lg sm:text-2xl leading-relaxed text-[#7A1E24] font-serif italic font-semibold">
          {{ invitation.quote.arabic }}
        </p>
        <div class="relative w-14 h-0.5 bg-[#C49A45] mx-auto" />
        <p class="relative text-sm sm:text-base text-[#5C4033] leading-relaxed max-w-2xl mx-auto">
          {{ invitation.quote.translation }}
        </p>
        <p class="relative text-xs font-semibold uppercase tracking-[0.24em] text-[#1C1917]">
          — {{ invitation.quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
