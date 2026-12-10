<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="news-announcement" class="py-16 sm:py-24 px-5 sm:px-8 bg-[#F3EFEA]">
    <div class="max-w-5xl mx-auto space-y-14">
      <!-- Wedding Announcement Article -->
      <div class="news-reveal grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-[#1A1817]/15 pb-14">
        <div class="md:col-span-7 space-y-4">
          <span class="inline-block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6E353B]">
            Pengumuman Resmi Pernikahan
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817] leading-tight">
            Dua Keluarga Bersatu dalam Hari yang Penuh Syukur
          </h2>
          <p class="text-sm sm:text-base text-[#4A4643] leading-relaxed first-letter:font-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#6E353B] first-letter:mr-2 first-letter:float-left">
            {{ invitation.opening_subtitle }} Bersama keluarga tercinta, {{ invitation.bride.nickname }} dan {{ invitation.groom.nickname }} mengundang Anda untuk menjadi saksi momen sakral pada {{ invitation.wedding_date_display }}.
          </p>
        </div>

        <div class="md:col-span-5">
          <div class="aspect-[4/3] overflow-hidden border border-[#1A1817]/15 bg-[#FAF8F5] p-2">
            <img
              :src="invitation.gallery[1]?.photo_url || invitation.hero_photo_url"
              alt="Wedding Announcement"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <!-- Editorial Quran Verse Pull-Quote -->
      <div class="news-reveal max-w-3xl mx-auto text-center space-y-5 py-2">
        <p
          dir="rtl"
          lang="ar"
          class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#1A1817] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="w-12 h-px bg-[#C78D94] mx-auto" />
        <p class="text-sm sm:text-base text-[#4A4643] italic font-serif leading-relaxed">
          {{ invitation.quote.translation }}
        </p>
        <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7F8E7B]">
          — {{ invitation.quote.reference }} —
        </p>
      </div>
    </div>
  </section>
</template>
