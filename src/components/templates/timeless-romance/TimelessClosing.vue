<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TimelessFloralLayer from './TimelessFloralLayer.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-26 px-5 pb-32 bg-[#F6EFE8] text-center overflow-hidden">
    <TimelessFloralLayer :show-petals="false" class="opacity-65" />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 tr-reveal">
      <div class="w-14 h-px bg-[#C9969D] mx-auto" />
      <p class="text-sm sm:text-base text-[#8A7872] leading-relaxed">
        {{ invitation.closing.message }}
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-[11px] uppercase tracking-[0.28em] text-[#869482] font-semibold">
          With Love
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-semibold italic text-[#342622]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#8A7872] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-6 text-[11px] text-[#8A7872]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#342622]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
