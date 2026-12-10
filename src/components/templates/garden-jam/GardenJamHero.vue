<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenJamEnvironment from './GardenJamEnvironment.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('gj-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="gj-hero"
    class="relative min-h-[100dvh] pt-12 pb-28 sm:py-24 px-5 sm:px-8 flex items-center justify-center overflow-hidden bg-[#FBF9F2]"
  >
    <GardenJamEnvironment show-pathway show-butterflies :show-petals="false" class="opacity-65 sm:opacity-75" />

    <div class="relative z-10 max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
      <p class="gj-hero-stagger text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#556B58]">
        {{ invitation.opening_title }}
      </p>

      <!-- Large Botanical Oval Frame -->
      <div class="gj-hero-photo relative mx-auto w-52 h-64 sm:w-80 sm:h-96">
        <div class="absolute -inset-2.5 sm:-inset-3 rounded-full border-2 border-[#F4D37E]/65 pointer-events-none" />
        <div class="w-full h-full rounded-full overflow-hidden border-[5px] sm:border-[6px] border-white shadow-[0_26px_60px_-20px_rgba(33,53,38,0.24)] bg-[#F2F5EC]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <div class="gj-hero-stagger space-y-1.5 sm:space-y-2">
        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#213526] italic">
          {{ invitation.bride.nickname }}
          <span class="not-italic font-normal text-[#F09E8C] mx-1.5">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
        <p class="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#556B58]">
          {{ invitation.wedding_date_display }}
        </p>
      </div>

      <p class="gj-hero-stagger text-xs sm:text-base text-[#556B58] max-w-xl mx-auto leading-relaxed bg-[#FBF9F2]/75 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none rounded-2xl px-3 py-2 sm:p-0">
        {{ invitation.opening_subtitle }}
      </p>

      <div class="gj-hero-stagger pt-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-[#8DAE78]/50 text-xs sm:text-sm font-semibold text-[#213526] hover:bg-[#213526] hover:text-[#FBF9F2] transition-colors shadow-xs cursor-pointer"
          @click="scrollToNext"
        >
          Jelajahi Taman Kami
          <ArrowDown class="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
</template>
