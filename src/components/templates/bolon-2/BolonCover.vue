<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import BolonEnvironment from './BolonEnvironment.vue'
import { MailOpen } from 'lucide-vue-next'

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
      class="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center p-4 sm:p-6 pt-12 overflow-hidden"
    >
      <BolonEnvironment show-architecture show-ulos-borders />

      <!-- Symmetrical Heritage Invitation Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-2xl bg-[#FAF6EE]/92 backdrop-blur-md border-2 border-[#C49A45]/55 px-5 py-6 sm:px-9 sm:py-9 text-center shadow-[0_24px_60px_-20px_rgba(28,25,23,0.28)] space-y-3.5 sm:space-y-4"
      >
        <!-- Inner Maroon & Gold Accent Line -->
        <div class="pointer-events-none absolute inset-2 rounded-xl border border-[#7A1E24]/30" />

        <p class="relative text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
          {{ invitation.opening_title }}
        </p>

        <!-- Symmetrical Cultural Portrait Frame -->
        <div class="relative mx-auto w-32 h-38 sm:w-40 sm:h-48">
          <div class="absolute -inset-2 rounded-xl border border-[#C49A45]/75 pointer-events-none" />
          <div class="w-full h-full rounded-lg overflow-hidden border-[3px] border-[#1C1917] shadow-md bg-[#F2EAD9]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="relative space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
            {{ invitation.bride.nickname }}
            <span class="text-[#7A1E24] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C4033]">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="relative rounded-xl bg-[#F2EAD9] border border-[#C49A45]/40 px-4 py-2.5 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#5C4033]">
            Kepada Yth.
          </p>
          <p class="font-serif text-lg sm:text-xl font-bold text-[#1C1917]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="relative w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#7A1E24] text-[#FAF6EE] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#1C1917] transition-colors shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <MailOpen class="w-4 h-4 text-[#C49A45]" />
          OPEN INVITATION
        </button>
      </div>
    </div>
  </Transition>
</template>
