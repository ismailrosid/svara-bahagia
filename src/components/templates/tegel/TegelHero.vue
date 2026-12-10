<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TegelGeometricEnvironment from './TegelGeometricEnvironment.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('tegel-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="tegel-hero"
    class="relative min-h-[100dvh] pt-14 pb-28 sm:py-24 px-5 sm:px-8 flex items-center justify-center overflow-hidden bg-[#FAF4E8]"
  >
    <TegelGeometricEnvironment show-tile-grid show-border-strip />

    <div class="relative z-10 max-w-5xl mx-auto w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <!-- Left: Geometric Framed Couple Photo -->
        <div class="lg:col-span-6 flex justify-center">
          <div class="tegel-hero-mask relative w-60 h-72 sm:w-80 sm:h-96 lg:w-[380px] lg:h-[460px]">
            <div class="absolute -inset-3 rounded-t-full rounded-b-3xl border-[3px] border-[#DFA943] pointer-events-none" />
            <div class="w-full h-full rounded-t-full rounded-b-2xl overflow-hidden border-[5px] border-[#1F565E] shadow-[0_24px_56px_-18px_rgba(59,41,34,0.28)] bg-[#F2E7D3]">
              <img
                :src="invitation.hero_photo_url"
                :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <!-- Right: Retro Editorial Composition -->
        <div class="lg:col-span-6 text-center lg:text-left space-y-4 sm:space-y-5 bg-[#FAF4E8]/85 sm:bg-transparent rounded-2xl p-4 sm:p-0">
          <span class="tegel-hero-stagger inline-block px-4 py-1 rounded-full bg-[#1F565E] text-[#FAF4E8] text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em]">
            {{ invitation.opening_title }}
          </span>

          <h1 class="tegel-hero-stagger font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3B2922] leading-[1.06]">
            {{ invitation.bride.nickname }}
            <span class="italic text-[#C86446] mx-1">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>

          <p class="tegel-hero-stagger text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#C86446]">
            {{ invitation.wedding_date_display }}
          </p>

          <p class="tegel-hero-stagger text-xs sm:text-base text-[#6B5449] max-w-md mx-auto lg:mx-0 leading-relaxed">
            {{ invitation.opening_subtitle }}
          </p>

          <div class="tegel-hero-stagger pt-1">
            <button
              type="button"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B2922] text-[#FAF4E8] text-xs font-bold uppercase tracking-wider hover:bg-[#C86446] transition-colors cursor-pointer"
              @click="scrollToNext"
            >
              Lihat Detail Acara
              <ArrowDown class="w-4 h-4 text-[#DFA943]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
