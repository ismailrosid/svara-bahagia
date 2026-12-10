<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import MountainsEnvironment from './MountainsEnvironment.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('mt-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="mt-hero"
    class="relative min-h-[100dvh] pt-12 pb-28 sm:py-24 px-5 sm:px-8 flex items-center justify-center overflow-hidden bg-[#FAF8F3]"
  >
    <MountainsEnvironment mode="morning" show-mist show-pines class="opacity-80" />

    <div class="relative z-10 max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
      <p class="mt-hero-stagger text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#647056]">
        {{ invitation.opening_title }}
      </p>

      <div class="mt-hero-photo relative mx-auto w-56 h-72 sm:w-80 sm:h-96">
        <div class="absolute -inset-2.5 sm:-inset-3 rounded-t-full rounded-b-[34px] border border-[#CFA6AB]/65 pointer-events-none" />
        <div class="w-full h-full rounded-t-full rounded-b-[28px] overflow-hidden border-[5px] border-white shadow-[0_24px_56px_-18px_rgba(43,62,49,0.22)] bg-[#ECEEEB]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <div class="mt-hero-stagger space-y-1.5 sm:space-y-2">
        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#2B3E31] italic">
          {{ invitation.bride.nickname }}
          <span class="not-italic font-normal text-[#CFA6AB] mx-1.5">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
        <p class="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#767C7A]">
          {{ invitation.wedding_date_display }}
        </p>
      </div>

      <p class="mt-hero-stagger text-xs sm:text-base text-[#767C7A] max-w-xl mx-auto leading-relaxed bg-[#FAF8F3]/80 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none rounded-2xl px-3 py-2 sm:p-0">
        {{ invitation.opening_subtitle }}
      </p>

      <div class="mt-hero-stagger pt-1">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-[#7F917B]/45 text-xs sm:text-sm font-semibold text-[#2B3E31] hover:bg-[#2B3E31] hover:text-[#FAF8F3] transition-colors shadow-xs cursor-pointer"
          @click="scrollToNext"
        >
          Jelajahi Perjalanan Kami
          <ArrowDown class="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
</template>
