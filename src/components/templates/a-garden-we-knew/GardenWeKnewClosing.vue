<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenWeKnewEnvironment from './GardenWeKnewEnvironment.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#F1EBE0] text-center overflow-hidden">
    <GardenWeKnewEnvironment :show-scenery="false" :show-petals="false" class="opacity-65" />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 agwk-reveal">
      <div class="w-12 h-px bg-[#C28473] mx-auto" />
      <p class="text-sm sm:text-base text-[#6D5D4E] leading-relaxed italic font-serif">
        “{{ invitation.closing.message }}”
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#68735B] font-semibold">
          Dengan Cinta &amp; Syukur
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold italic text-[#382F27]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#6D5D4E] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-5 text-[11px] text-[#6D5D4E]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#382F27]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
