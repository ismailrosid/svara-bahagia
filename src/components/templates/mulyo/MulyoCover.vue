<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MulyoLivingEnvironment from './MulyoLivingEnvironment.vue'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'
import MulyoButton from './MulyoButton.vue'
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
    leave-to-class="opacity-0 scale-105 -translate-y-6"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      <!-- Living Illustrated Garden Environment -->
      <MulyoLivingEnvironment
        show-landscape
        show-carved-corners
        show-falling-leaves
      />

      <!-- Central Translucent Cream Invitation Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-[30px] border border-[#C5A059]/45 bg-[#FAF6EF]/86 backdrop-blur-md px-5 py-6 sm:px-10 sm:py-10 text-center shadow-[0_24px_64px_-20px_rgba(61,48,40,0.22)] space-y-3.5 sm:space-y-5"
      >
        <p class="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#5F6F52] font-semibold">
          {{ invitation.opening_title }}
        </p>

        <!-- Central Couple Portrait Inside Ornamental Frame -->
        <div class="relative mx-auto w-32 h-38 sm:w-44 sm:h-52">
          <div
            class="absolute -inset-2 rounded-t-full rounded-b-[28px] border border-[#C5A059]/65 pointer-events-none"
          />
          <div
            class="absolute -inset-3.5 rounded-t-full rounded-b-[32px] border border-[#7C9070]/35 border-dashed pointer-events-none"
          />
          <div class="w-full h-full rounded-t-full rounded-b-[24px] overflow-hidden border-[3px] border-white shadow-md bg-[#F3ECE0]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#3D3028] italic leading-tight">
            {{ invitation.bride.nickname }}
            <span class="text-2xl font-normal not-italic text-[#D8A7B1] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-medium tracking-[0.22em] uppercase text-[#7A6A5C] pt-1">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <MulyoFloralOrnament variant="divider" />

        <!-- Dynamic Guest Name -->
        <div class="rounded-2xl bg-white/75 border border-[#7C9070]/25 px-4 py-3 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#7A6A5C]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p class="font-serif text-lg sm:text-xl font-semibold text-[#3D3028]">
            {{ guestName }}
          </p>
        </div>

        <MulyoButton class="w-full py-3.5!" @click="emit('open')">
          <MailOpen class="w-4 h-4" />
          Buka Undangan
        </MulyoButton>
      </div>
    </div>
  </Transition>
</template>
