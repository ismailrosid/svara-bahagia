<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenJamEnvironment from './GardenJamEnvironment.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#F2F5EC] text-center overflow-hidden">
    <GardenJamEnvironment :show-pathway="false" show-butterflies :show-petals="false" class="opacity-65" />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 gj-reveal">
      <div class="w-14 h-1 rounded-full bg-[#F4D37E] mx-auto" />
      <p class="text-sm sm:text-base text-[#556B58] leading-relaxed">
        {{ invitation.closing.message }}
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#789268] font-semibold">
          Sampai Jumpa di Taman
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold italic text-[#213526]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#556B58] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-5 text-[11px] text-[#556B58]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#213526]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
