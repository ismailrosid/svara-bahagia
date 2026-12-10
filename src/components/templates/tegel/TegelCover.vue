<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TegelGeometricEnvironment from './TegelGeometricEnvironment.vue'
import { ArrowRight } from 'lucide-vue-next'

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
      class="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center p-4 sm:p-6 pt-10 overflow-hidden"
    >
      <TegelGeometricEnvironment show-tile-grid show-border-strip />

      <!-- Vintage Tile Framed Cover Card -->
      <div
        class="relative z-10 w-full max-w-md rounded-[28px] bg-[#FAF4E8]/95 border-[3px] border-[#1F565E] px-5 py-6 sm:px-9 sm:py-9 text-center shadow-[0_24px_60px_-20px_rgba(59,41,34,0.28)] space-y-3.5 sm:space-y-4"
      >
        <div class="pointer-events-none absolute inset-2 rounded-[20px] border border-[#C86446]/45" />

        <p class="relative text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#C86446]">
          {{ invitation.opening_title }}
        </p>

        <!-- Geometric Arched Couple Portrait -->
        <div class="relative mx-auto w-32 h-38 sm:w-40 sm:h-48">
          <div class="absolute -inset-2 rounded-t-full rounded-b-2xl border-2 border-[#DFA943] pointer-events-none" />
          <div class="w-full h-full rounded-t-full rounded-b-xl overflow-hidden border-[3px] border-[#3B2922] shadow-md bg-[#F2E7D3]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="relative space-y-1">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2922]">
            {{ invitation.bride.nickname }}
            <span class="italic text-[#C86446] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-[#1F565E]">
            {{ invitation.wedding_date_display }}
          </p>
        </div>

        <!-- Dynamic Guest Name -->
        <div class="relative rounded-xl bg-[#F2E7D3] border border-[#C86446]/35 px-4 py-2.5 space-y-0.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#6B5449]">
            Kepada Yth.
          </p>
          <p class="font-serif text-lg sm:text-xl font-bold text-[#3B2922]">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="relative w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#C86446] text-[#FAF4E8] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1F565E] transition-colors shadow-sm cursor-pointer"
          @click="emit('open')"
        >
          <span>OPEN OUR STORY</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </Transition>
</template>
