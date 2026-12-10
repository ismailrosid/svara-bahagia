<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import NewsBotanicalAccent from './NewsBotanicalAccent.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#F3EFEA] text-center border-t border-[#1A1817]/15 overflow-hidden">
    <NewsBotanicalAccent
      variant="corner-line"
      class="absolute bottom-0 right-0 w-36 h-36 opacity-60 rotate-180"
    />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 news-reveal">
      <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6E353B]">
        BACK COVER • THANK YOU
      </p>
      <p class="text-sm sm:text-base text-[#4A4643] leading-relaxed font-serif italic">
        “{{ invitation.closing.message }}”
      </p>
      <div class="w-12 h-px bg-[#1A1817]/25 mx-auto" />
      <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817]">
        {{ invitation.closing.signature }}
      </h3>
      <p class="text-xs uppercase tracking-[0.22em] text-[#4A4643]">
        {{ invitation.wedding_date_display }}
      </p>
      <p class="pt-5 text-[11px] text-[#4A4643]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#1A1817]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
