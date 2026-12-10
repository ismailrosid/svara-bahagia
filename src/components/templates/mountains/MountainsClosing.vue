<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MountainsEnvironment from './MountainsEnvironment.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-26 px-5 pb-32 text-center overflow-hidden">
    <!-- Golden-Hour Sunset Mountain Landscape -->
    <MountainsEnvironment mode="sunset" show-mist show-pines />

    <div class="relative z-10 max-w-xl mx-auto rounded-[28px] bg-[#FAF8F3]/85 backdrop-blur-sm border border-[#CFA6AB]/45 p-8 sm:p-10 space-y-5 mt-reveal">
      <div class="w-12 h-px bg-[#CFA6AB] mx-auto" />
      <p class="text-sm sm:text-base text-[#767C7A] leading-relaxed italic font-serif">
        “{{ invitation.closing.message }}”
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#647056] font-semibold">
          Sampai Jumpa di Puncak Bahagia
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold italic text-[#2B3E31]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#767C7A] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-4 text-[11px] text-[#767C7A]/85">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#2B3E31]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
