<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'

defineProps<{
  quote: WeddingInvitationData['quote']
}>()
</script>

<template>
  <section class="py-16 sm:py-22 px-5 bg-[#F5EFE6]/70">
    <div
      class="mulyo-reveal max-w-3xl mx-auto rounded-[28px] bg-[#FAF6EF] border border-[#7C9070]/25 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-xs space-y-6"
    >
      <p
        dir="rtl"
        lang="ar"
        class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#3D3028] font-serif"
      >
        {{ quote.arabic }}
      </p>

      <MulyoFloralOrnament variant="divider" />

      <p class="text-sm sm:text-base text-[#7A6A5C] italic leading-relaxed max-w-2xl mx-auto">
        {{ quote.translation }}
      </p>

      <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#5F6F52]">
        — {{ quote.reference }} —
      </p>
    </div>
  </section>
</template>
