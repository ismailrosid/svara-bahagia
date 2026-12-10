<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="news-couple" class="py-18 sm:py-26 px-5 sm:px-8 bg-[#FAF8F5]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="news-reveal border-b border-[#1A1817]/20 pb-4 flex items-baseline justify-between">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817]">
          Profil Mempelai
        </h2>
        <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#6E353B]">
          THE BRIDE &amp; GROOM
        </span>
      </div>

      <!-- Asymmetric Editorial Spreads -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div class="md:col-span-5 news-reveal">
          <div class="aspect-[4/5] bg-[#F3EFEA] border border-[#1A1817]/15 p-2">
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div class="md:col-span-7 news-reveal space-y-3">
          <span class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C78D94]">
            Mempelai Wanita
          </span>
          <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817]">
            {{ bride.full_name }}
          </h3>
          <p class="text-xs font-semibold uppercase tracking-wider text-[#7F8E7B]">
            {{ bride.child_order }}
          </p>
          <p class="text-sm font-medium text-[#1A1817]">
            {{ bride.father_name }} &amp; {{ bride.mother_name }}
          </p>
          <p class="text-sm text-[#4A4643] leading-relaxed pt-1">
            {{ bride.bio }}
          </p>
          <p v-if="bride.instagram" class="text-xs font-semibold text-[#6E353B]">
            {{ bride.instagram }}
          </p>
        </div>
      </div>

      <div class="border-t border-[#1A1817]/10" />

      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div class="md:col-span-7 md:order-1 order-2 news-reveal space-y-3 md:text-right">
          <span class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7F8E7B]">
            Mempelai Pria
          </span>
          <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817]">
            {{ groom.full_name }}
          </h3>
          <p class="text-xs font-semibold uppercase tracking-wider text-[#C78D94]">
            {{ groom.child_order }}
          </p>
          <p class="text-sm font-medium text-[#1A1817]">
            {{ groom.father_name }} &amp; {{ groom.mother_name }}
          </p>
          <p class="text-sm text-[#4A4643] leading-relaxed pt-1">
            {{ groom.bio }}
          </p>
          <p v-if="groom.instagram" class="text-xs font-semibold text-[#6E353B]">
            {{ groom.instagram }}
          </p>
        </div>
        <div class="md:col-span-5 md:order-2 order-1 news-reveal">
          <div class="aspect-[4/5] bg-[#F3EFEA] border border-[#1A1817]/15 p-2">
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
