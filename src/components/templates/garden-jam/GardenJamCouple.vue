<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="gj-couple" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FBF9F2]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="gj-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#789268]">
          Mempelai
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#213526]">
          Dua Hati di Taman Kebahagiaan
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        <!-- Bride -->
        <article class="gj-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-full border-2 border-[#E0A3B0]/65 pointer-events-none" />
            <div class="w-full h-full rounded-full overflow-hidden border-[5px] border-white shadow-md bg-[#F2F5EC]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3 py-0.5 rounded-full bg-[#E0A3B0]/30 text-[11px] font-semibold text-[#213526]">
              Mempelai Wanita
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#213526]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#789268]">{{ bride.child_order }}</p>
            <p class="text-sm font-medium text-[#213526]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#556B58] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#F09E8C] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom -->
        <article class="gj-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-full border-2 border-[#8DAE78]/65 pointer-events-none" />
            <div class="w-full h-full rounded-full overflow-hidden border-[5px] border-white shadow-md bg-[#F2F5EC]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3 py-0.5 rounded-full bg-[#8DAE78]/25 text-[11px] font-semibold text-[#213526]">
              Mempelai Pria
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#213526]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#789268]">{{ groom.child_order }}</p>
            <p class="text-sm font-medium text-[#213526]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#556B58] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#789268] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
