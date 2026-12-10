<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import GardenWeKnewEnvironment from './GardenWeKnewEnvironment.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('agwk-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="agwk-hero"
    class="relative min-h-[100dvh] pt-12 pb-28 sm:py-24 px-5 sm:px-8 flex items-center justify-center overflow-hidden bg-[#F9F6EE]"
  >
    <GardenWeKnewEnvironment show-scenery :show-petals="false" class="opacity-70" />

    <div class="relative z-10 max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
      <p class="agwk-hero-stagger text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#68735B]">
        {{ invitation.opening_title }}
      </p>

      <div class="agwk-hero-photo relative mx-auto w-56 h-72 sm:w-80 sm:h-96">
        <div class="absolute -inset-2.5 sm:-inset-3 rounded-t-full rounded-b-[32px] border border-[#C28473]/55 pointer-events-none" />
        <div class="w-full h-full rounded-t-full rounded-b-[26px] overflow-hidden border-[5px] border-[#F9F6EE] shadow-[0_24px_56px_-18px_rgba(56,47,39,0.22)] bg-[#F1EBE0]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <div class="agwk-hero-stagger space-y-1.5 sm:space-y-2">
        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#382F27] italic">
          {{ invitation.bride.nickname }}
          <span class="not-italic font-normal text-[#C28473] mx-1.5">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
        <p class="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#6D5D4E]">
          {{ invitation.wedding_date_display }}
        </p>
      </div>

      <p class="agwk-hero-stagger text-xs sm:text-base text-[#6D5D4E] max-w-xl mx-auto leading-relaxed bg-[#F9F6EE]/75 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none rounded-2xl px-3 py-2 sm:p-0">
        {{ invitation.opening_subtitle }}
      </p>

      <div class="agwk-hero-stagger pt-1">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F9F6EE]/90 border border-[#8D9B84]/50 text-xs sm:text-sm font-semibold text-[#382F27] hover:bg-[#4B5641] hover:text-[#F9F6EE] transition-colors shadow-xs cursor-pointer"
          @click="scrollToNext"
        >
          Telusuri Kenangan
          <ArrowDown class="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
</template>
