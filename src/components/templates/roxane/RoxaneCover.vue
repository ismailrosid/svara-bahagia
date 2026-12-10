<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import { ROXANE_ASSETS } from '@/design-system/templates/roxane/roxane.assets'
import { ArrowUpRight } from 'lucide-vue-next'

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
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-full"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] bg-[#181716] text-[#FDFCFA] flex flex-col justify-between p-4 sm:p-8 overflow-hidden"
    >
      <!-- Top Minimal Metadata Bar -->
      <div class="max-w-6xl mx-auto w-full flex items-center justify-between text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#EAE3D8]/75 border-b border-white/15 pb-2.5 shrink-0">
        <span>{{ ROXANE_ASSETS.editorialLabel }}</span>
        <span class="hidden sm:inline">{{ invitation.wedding_date_display }}</span>
      </div>

      <!-- Dominant Photographic & Typographic Composition -->
      <div class="max-w-5xl mx-auto w-full my-auto py-2 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-10 items-center">
        <!-- Photo -->
        <div class="md:col-span-6">
          <div class="relative mx-auto w-48 h-56 sm:w-full sm:max-w-sm sm:h-auto sm:aspect-[4/5] overflow-hidden border border-white/20 bg-[#262422]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <!-- Oversized Couple Names & CTA -->
        <div class="md:col-span-6 text-center md:text-left space-y-3 sm:space-y-5">
          <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#E8D8D5]">
            {{ ROXANE_ASSETS.dateLabelPrefix }} • {{ invitation.wedding_date_display }}
          </p>

          <h1 class="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FDFCFA] leading-[1.02]">
            {{ invitation.bride.nickname }}
            <span class="italic font-normal text-[#E8D8D5] text-2xl sm:text-4xl mx-1 sm:block sm:my-1">
              &amp;
            </span>
            {{ invitation.groom.nickname }}
          </h1>

          <div class="border-l-2 border-[#5E232B] pl-3 sm:pl-4 text-left max-w-xs mx-auto md:mx-0">
            <p class="text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#EAE3D8]/70">
              Invited Guest
            </p>
            <p class="font-serif text-base sm:text-xl text-[#FDFCFA] font-medium">
              {{ guestName }}
            </p>
          </div>

          <button
            type="button"
            class="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FDFCFA] text-[#181716] text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#E8D8D5] transition-colors cursor-pointer"
            @click="emit('open')"
          >
            <span>OPEN THE INVITATION</span>
            <ArrowUpRight class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Bottom Minimal Line -->
      <div class="max-w-6xl mx-auto w-full border-t border-white/15 pt-2.5 flex items-center justify-center sm:justify-between text-[10px] uppercase tracking-[0.26em] text-[#EAE3D8]/60 shrink-0">
        <span>SVARA BAHAGIA — ROXANE</span>
        <span class="hidden sm:inline">CONTEMPORARY MINIMALIST ROMANCE</span>
      </div>
    </div>
  </Transition>
</template>
