<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MountainsEnvironment from './MountainsEnvironment.vue'
import { Mountain } from 'lucide-vue-next'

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
    leave-active-class="transition-all duration-1000 ease-in-out"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-105"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      <MountainsEnvironment mode="morning" show-mist show-pines />

      <!-- Serene Alpine Glass Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-[30px] bg-[#FAF8F3]/88 backdrop-blur-md border border-[#7F917B]/40 px-5 py-6 sm:px-9 sm:py-10 text-center shadow-[0_24px_60px_-20px_rgba(43,62,49,0.22)] space-y-3.5 sm:space-y-5"
      >
        <p class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#647056]">
          {{ invitation.opening_title }}
        </p>

        <!-- Alpine Framed Couple Portrait -->
        <div class="relative mx-auto w-32 h-40 sm:w-44 sm:h-52">
          <div class="absolute -inset-2 rounded-t-full rounded-b-[24px] border border-[#CFA6AB]/65 pointer-events-none" />
          <div class="w-full h-full rounded-t-full rounded-b-[20px] overflow-hidden border-[4px] border-white shadow-md bg-[#ECEEEB]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#2B3E31] italic">
            {{ invitation.bride.nickname }}
            <span class="not-italic font-normal text-[#CFA6AB] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-medium uppercase tracking-[0.22em] text-[#767C7A]">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="rounded-2xl bg-white/80 border border-[#7F917B]/25 px-4 py-3 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#767C7A]">
            Kepada Yth.
          </p>
          <p class="font-serif text-lg sm:text-xl font-semibold text-[#2B3E31]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#2B3E31] text-[#FAF8F3] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#647056] transition-colors shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <Mountain class="w-4 h-4 text-[#CFA6AB]" />
          ENTER OUR STORY
        </button>
      </div>
    </div>
  </Transition>
</template>
