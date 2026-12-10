<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenJamEnvironment from './GardenJamEnvironment.vue'
import { Sparkles } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
  guestName: string
  isOpen: boolean
}>()

const emit = defineEmits<{
  open: []
}>()
</script>

<template>
  <Transition
    leave-active-class="transition-all duration-900 ease-in-out"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-105"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      <GardenJamEnvironment show-pathway show-butterflies show-petals />

      <!-- Central Secret Garden Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-[32px] bg-[#FBF9F2]/88 backdrop-blur-md border border-[#8DAE78]/45 px-5 py-6 sm:px-9 sm:py-10 text-center shadow-[0_24px_60px_-20px_rgba(33,53,38,0.22)] space-y-3.5 sm:space-y-5"
      >
        <p class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#556B58]">
          {{ invitation.opening_title }}
        </p>

        <!-- Oval Botanical Portrait Frame -->
        <div class="relative mx-auto w-32 h-40 sm:w-44 sm:h-52">
          <div class="absolute -inset-2 rounded-full border border-[#F4D37E]/75 pointer-events-none" />
          <div class="absolute -inset-3.5 rounded-full border border-[#8DAE78]/40 border-dashed pointer-events-none" />
          <div class="w-full h-full rounded-full overflow-hidden border-[4px] border-white shadow-md bg-[#F2F5EC]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#213526] italic">
            {{ invitation.bride.nickname }}
            <span class="not-italic font-normal text-[#F09E8C] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-medium uppercase tracking-[0.22em] text-[#556B58]">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="rounded-2xl bg-white/80 border border-[#8DAE78]/30 px-4 py-3 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#556B58]">
            Kepada Yth.
          </p>
          <p class="font-serif text-lg sm:text-xl font-semibold text-[#213526]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#213526] text-[#FBF9F2] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#789268] transition-colors shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <Sparkles class="w-4 h-4 text-[#F4D37E]" />
          Masuk ke Taman &amp; Buka Undangan
        </button>
      </div>
    </div>
  </Transition>
</template>
