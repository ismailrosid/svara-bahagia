<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TimelessFloralLayer from './TimelessFloralLayer.vue'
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
    leave-active-class="transition-all duration-1000 ease-in-out"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-105"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] bg-[#FBF8F4] flex items-center justify-center p-4 sm:p-8 overflow-hidden"
    >
      <TimelessFloralLayer show-petals />

      <!-- Luxury Stationery Editorial Card -->
      <div
        class="relative z-10 w-full max-w-lg rounded-[26px] bg-[#FBF8F4]/90 backdrop-blur-md border border-[#C8B098]/55 p-5 sm:p-10 text-center shadow-[0_30px_70px_-24px_rgba(52,38,34,0.2)] space-y-4 sm:space-y-6"
      >
        <!-- Inner Hairline Frame -->
        <div class="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[18px] border border-[#C9969D]/30" />

        <p class="relative text-[10px] sm:text-xs font-medium uppercase tracking-[0.35em] text-[#8A7872]">
          {{ invitation.opening_title }}
        </p>

        <!-- Editorial Couple Portrait -->
        <div class="relative mx-auto w-36 h-44 sm:w-52 sm:h-64 rounded-2xl overflow-hidden border-[4px] border-white shadow-md bg-[#F6EFE8]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>

        <div class="relative space-y-2">
          <h1 class="font-serif text-3xl sm:text-4xl font-semibold text-[#342622] tracking-tight">
            {{ invitation.bride.nickname }}
            <span class="italic font-normal text-[#C9969D] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs uppercase tracking-[0.26em] text-[#869482] font-medium">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="relative rounded-2xl bg-[#F6EFE8]/85 border border-[#C8B098]/35 px-5 py-3.5 space-y-1">
          <p class="text-[10px] uppercase tracking-[0.22em] text-[#8A7872]">
            Undangan Kehormatan Untuk
          </p>
          <p class="font-serif text-lg sm:text-xl font-semibold text-[#342622]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="relative inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-7 rounded-full bg-[#342622] text-[#FBF8F4] text-xs sm:text-sm font-medium tracking-wider uppercase hover:bg-[#C9969D] hover:text-[#342622] transition-all duration-300 shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <MailOpen class="w-4 h-4" />
          Buka Undangan
        </button>
      </div>
    </div>
  </Transition>
</template>
