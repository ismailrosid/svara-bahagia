<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import { ROXANE_ASSETS } from '@/design-system/templates/roxane/roxane.assets'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('rx-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="rx-hero"
    class="relative min-h-[100dvh] pt-10 pb-28 sm:py-20 px-5 sm:px-8 flex items-center bg-[#FDFCFA] text-[#181716] overflow-hidden"
  >
    <div class="max-w-6xl mx-auto w-full space-y-8 sm:space-y-12">
      <!-- Top Minimal Editorial Rule -->
      <div class="rx-hero-stagger flex flex-wrap items-center justify-between gap-2 border-b border-[#181716]/15 pb-3 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#7D7268]">
        <span>{{ ROXANE_ASSETS.editorialLabel }}</span>
        <span class="text-[#5E232B]">{{ invitation.wedding_date_display }}</span>
      </div>

      <!-- Oversized Couple Names -->
      <div class="rx-hero-stagger space-y-2">
        <h1 class="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#181716] leading-[0.98]">
          {{ invitation.bride.nickname }}
          <span class="italic font-normal text-[#7D7268] mx-1">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
      </div>

      <!-- Asymmetric Photo + Minimal Intro Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div class="lg:col-span-8">
          <div class="rx-hero-mask aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#EAE3D8]">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-4 rx-hero-stagger space-y-5 border-t lg:border-t-0 lg:border-l border-[#181716]/15 pt-5 lg:pt-0 lg:pl-7">
          <p class="text-xs sm:text-sm text-[#7D7268] leading-relaxed">
            {{ invitation.opening_subtitle }}
          </p>
          <button
            type="button"
            class="inline-flex items-center gap-2 px-6 py-3 bg-[#181716] text-[#FDFCFA] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#5E232B] transition-colors cursor-pointer"
            @click="scrollToNext"
          >
            Explore Details
            <ArrowDown class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
