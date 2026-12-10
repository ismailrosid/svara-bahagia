<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenWeKnewEnvironment from './GardenWeKnewEnvironment.vue'
import { Flower2 } from 'lucide-vue-next'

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
      <GardenWeKnewEnvironment show-scenery show-petals />

      <!-- Nostalgic Vintage Memory Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-[28px] bg-[#F9F6EE]/88 backdrop-blur-md border border-[#8D9B84]/45 px-5 py-6 sm:px-9 sm:py-10 text-center shadow-[0_24px_60px_-20px_rgba(56,47,39,0.22)] space-y-3.5 sm:space-y-5"
      >
        <div class="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#6D5D4E]/20" />

        <p class="relative text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#68735B]">
          {{ invitation.opening_title }}
        </p>

        <!-- Vintage Arched Couple Portrait -->
        <div class="relative mx-auto w-32 h-40 sm:w-44 sm:h-52">
          <div class="absolute -inset-2 rounded-t-full rounded-b-[24px] border border-[#C28473]/55 pointer-events-none" />
          <div class="w-full h-full rounded-t-full rounded-b-[20px] overflow-hidden border-[4px] border-[#F9F6EE] shadow-md bg-[#F1EBE0]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="relative space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#382F27] italic">
            {{ invitation.bride.nickname }}
            <span class="not-italic font-normal text-[#C28473] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-medium uppercase tracking-[0.22em] text-[#6D5D4E]">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="relative rounded-2xl bg-[#F1EBE0]/85 border border-[#8D9B84]/30 px-4 py-3 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#6D5D4E]">
            Kepada Yth.
          </p>
          <p class="font-serif text-lg sm:text-xl font-semibold text-[#382F27]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="relative w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#4B5641] text-[#F9F6EE] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#382F27] transition-colors shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <Flower2 class="w-4 h-4 text-[#C59B9B]" />
          ENTER OUR GARDEN
        </button>
      </div>
    </div>
  </Transition>
</template>
