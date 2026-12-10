<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TegelGeometricEnvironment from './TegelGeometricEnvironment.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#FAF4E8] text-center overflow-hidden">
    <TegelGeometricEnvironment show-tile-grid :show-border-strip="false" class="opacity-70" />

    <div class="relative z-10 max-w-xl mx-auto rounded-[28px] bg-[#FAF4E8]/92 border-2 border-[#1F565E] p-8 sm:p-10 space-y-5 tegel-reveal">
      <div class="w-14 h-1 rounded-full bg-[#C86446] mx-auto" />
      <p class="text-sm sm:text-base text-[#6B5449] leading-relaxed">
        {{ invitation.closing.message }}
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#1F565E] font-bold">
          Terima Kasih &amp; Sampai Jumpa
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2922]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#C86446] font-semibold pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-4 text-[11px] text-[#6B5449]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#3B2922]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
