<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import TimelessFloralLayer from './TimelessFloralLayer.vue'
import { ArrowDown } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
}>()

const scrollToNext = () => {
  const el = document.getElementById('tr-intro')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="tr-hero"
    class="relative min-h-[100dvh] pt-12 pb-28 sm:py-24 px-5 sm:px-8 flex items-center overflow-hidden bg-[#FBF8F4]"
  >
    <TimelessFloralLayer :show-petals="false" class="opacity-70" />

    <div class="relative z-10 max-w-6xl mx-auto w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <!-- Editorial Typography Column (Left on Desktop) -->
        <div class="lg:col-span-5 order-2 lg:order-1 text-center lg:text-left space-y-6">
          <p class="tr-hero-stagger text-[11px] font-semibold uppercase tracking-[0.34em] text-[#869482]">
            {{ invitation.opening_title }}
          </p>

          <h1 class="tr-hero-stagger font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#342622] leading-[1.08]">
            {{ invitation.bride.nickname }}
            <span class="block italic font-normal text-[#C9969D] text-3xl sm:text-4xl my-1">
              &amp;
            </span>
            {{ invitation.groom.nickname }}
          </h1>

          <div class="tr-hero-stagger w-16 h-px bg-[#C9969D] mx-auto lg:mx-0" />

          <p class="tr-hero-stagger text-xs sm:text-sm uppercase tracking-[0.26em] text-[#8A7872]">
            {{ invitation.wedding_date_display }}
          </p>

          <p class="tr-hero-stagger text-sm sm:text-base text-[#8A7872] leading-relaxed max-w-md mx-auto lg:mx-0">
            {{ invitation.opening_subtitle }}
          </p>

          <div class="tr-hero-stagger pt-2">
            <button
              type="button"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#342622]/25 text-xs font-semibold uppercase tracking-widest text-[#342622] hover:bg-[#342622] hover:text-[#FBF8F4] transition-colors cursor-pointer"
              @click="scrollToNext"
            >
              Jelajahi Kisah Kami
              <ArrowDown class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <!-- Large Editorial Photograph Column (Right on Desktop) -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="tr-hero-photo relative max-w-xl mx-auto">
            <div class="hidden sm:block absolute -inset-4 rounded-[32px] border border-[#C8B098]/50 pointer-events-none" />
            <div class="rounded-[28px] overflow-hidden border-[6px] border-white shadow-[0_28px_65px_-22px_rgba(52,38,34,0.22)] aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/4.6] bg-[#F6EFE8]">
              <img
                :src="invitation.hero_photo_url"
                :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
