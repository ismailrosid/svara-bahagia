<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#F5EFE6] text-center overflow-hidden">
    <MulyoFloralOrnament
      variant="corner-br"
      class="absolute bottom-0 right-0 w-44 sm:w-60 h-44 sm:h-60 opacity-65"
    />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 mulyo-reveal">
      <MulyoFloralOrnament variant="divider" />

      <p class="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
        {{ invitation.closing.message }}
      </p>

      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#5F6F52] font-semibold">
          Kami yang Berbahagia
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold italic text-[#3D3028]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#7A6A5C] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>

      <p class="pt-6 text-[11px] text-[#7A6A5C]/75">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#3D3028]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
