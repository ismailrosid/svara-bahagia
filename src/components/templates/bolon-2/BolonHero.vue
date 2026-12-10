<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import BolonEnvironment from './BolonEnvironment.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('bolon-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="bolon-hero"
    class="relative min-h-[100dvh] pt-16 pb-28 sm:py-24 px-5 sm:px-8 flex items-center justify-center overflow-hidden bg-[#FAF6EE]"
  >
    <BolonEnvironment show-architecture show-ulos-borders />

    <div class="relative z-10 max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
      <p class="bolon-hero-stagger text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#7A1E24]">
        {{ invitation.opening_title }}
      </p>

      <!-- Cultural Framed Couple Portrait -->
      <div class="bolon-hero-photo relative mx-auto w-56 h-68 sm:w-76 sm:h-92">
        <div class="absolute -inset-2.5 rounded-2xl border-2 border-[#C49A45]/65 pointer-events-none" />
        <div class="w-full h-full rounded-xl overflow-hidden border-[4px] border-[#1C1917] shadow-[0_24px_56px_-18px_rgba(28,25,23,0.28)] bg-[#F2EAD9]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <div class="bolon-hero-stagger space-y-1.5 sm:space-y-2">
        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#1C1917]">
          {{ invitation.bride.nickname }}
          <span class="text-[#7A1E24] mx-1.5">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
        <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#5C4033]">
          {{ invitation.wedding_date_display }}
        </p>
      </div>

      <p class="bolon-hero-stagger text-xs sm:text-base text-[#5C4033] max-w-xl mx-auto leading-relaxed bg-[#FAF6EE]/80 sm:bg-transparent rounded-xl px-3 py-2 sm:p-0">
        {{ invitation.opening_subtitle }}
      </p>

      <div class="bolon-hero-stagger pt-1">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1C1917] text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider hover:bg-[#7A1E24] transition-colors shadow-xs cursor-pointer"
          @click="scrollToNext"
        >
          Lihat Informasi Acara
          <ArrowDown class="w-4 h-4 text-[#C49A45]" />
        </button>
      </div>
    </div>
  </section>
</template>
