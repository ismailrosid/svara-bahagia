<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import BolonEnvironment from './BolonEnvironment.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <footer class="relative py-20 sm:py-24 px-5 pb-32 bg-[#F2EAD9] text-center overflow-hidden">
    <BolonEnvironment show-architecture :show-ulos-borders="false" />

    <div class="relative z-10 max-w-xl mx-auto space-y-5 bolon-reveal">
      <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
      <p class="text-sm sm:text-base text-[#5C4033] leading-relaxed">
        {{ invitation.closing.message }}
      </p>
      <div class="pt-2 space-y-1">
        <p class="text-xs uppercase tracking-[0.25em] text-[#7A1E24] font-semibold">
          Horas &amp; Mauliate Godang
        </p>
        <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          {{ invitation.closing.signature }}
        </h3>
        <p class="text-xs text-[#5C4033] pt-1">
          {{ invitation.wedding_date_display }}
        </p>
      </div>
      <p class="pt-5 text-[11px] text-[#5C4033]/80">
        Tema <strong>{{ invitation.theme.theme_name }}</strong> • Digital Invitation by
        <router-link to="/" class="underline hover:text-[#1C1917]">SVARA BAHAGIA</router-link>
      </p>
    </div>
  </footer>
</template>
