<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import { NEWS_EDITORIAL_LABELS } from '@/design-system/templates/news/news.assets'
import NewsBotanicalAccent from './NewsBotanicalAccent.vue'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="news-hero" class="py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF8F5] text-[#1A1817]">
    <div class="max-w-6xl mx-auto space-y-8">
      <!-- Masthead Bar -->
      <div class="news-hero-stagger border-y border-[#1A1817]/20 py-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#4A4643]">
        <span>{{ NEWS_EDITORIAL_LABELS.issueTag }}</span>
        <span class="text-[#6E353B]">{{ invitation.wedding_date_display }}</span>
        <span>{{ NEWS_EDITORIAL_LABELS.editionPrefix }}</span>
      </div>

      <!-- Expressive Editorial Title -->
      <div class="news-hero-stagger text-center space-y-3 py-2">
        <h1 class="font-serif text-4xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#1A1817] leading-[1.1]">
          {{ invitation.bride.nickname }}
          <span class="italic font-normal text-[#C78D94] mx-2">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>
        <p class="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#7F8E7B] font-semibold">
          Sebuah Perayaan Cinta &amp; Komitmen Seumur Hidup
        </p>
      </div>

      <!-- Large Masked Magazine Photograph + Caption Column -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div class="lg:col-span-9">
          <div class="news-hero-mask relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#F3EFEA] border border-[#1A1817]/15 p-2">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-3 news-hero-stagger space-y-4 border-l border-[#1A1817]/15 pl-5">
          <NewsBotanicalAccent variant="pressed-stem" class="w-16 h-24 opacity-80" />
          <p class="text-xs sm:text-sm text-[#4A4643] leading-relaxed italic font-serif">
            “{{ invitation.opening_subtitle }}”
          </p>
          <p class="text-[10px] uppercase tracking-[0.22em] text-[#6E353B] font-semibold">
            VOL. 01 — {{ new Date(invitation.wedding_date_iso).getFullYear() }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
