<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="py-20 sm:py-26 px-5 pb-32 bg-[#181716] text-[#FDFCFA] text-center">
    <div class="max-w-3xl mx-auto space-y-6 rx-reveal">
      <div class="mx-auto w-28 h-28 rounded-full overflow-hidden border-2 border-[#E8D8D5]/50">
        <img
          :src="invitation.hero_photo_url"
          :alt="invitation.closing.signature"
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <p class="text-sm sm:text-base text-[#EAE3D8]/85 max-w-lg mx-auto leading-relaxed italic font-serif">
        “{{ invitation.closing.message }}”
      </p>

      <h3 class="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#FDFCFA]">
        {{ invitation.closing.signature }}
      </h3>

      <p class="text-xs uppercase tracking-[0.28em] text-[#E8D8D5]">
        {{ invitation.wedding_date_display }}
      </p>

      <p class="pt-6 text-[11px] text-[#EAE3D8]/60">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#FDFCFA]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
