<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="tegel-couple" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF4E8]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="tegel-reveal text-center space-y-2.5">
        <span class="text-[11px] font-bold uppercase tracking-[0.28em] text-[#C86446]">
          Mempelai
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2922]">
          Dua Hati Satu Pola
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        <!-- Bride (Circular Tile Frame) -->
        <article class="tegel-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-56 sm:w-64 sm:h-64">
            <div class="absolute -inset-3 rounded-full border-[3px] border-dashed border-[#C86446] pointer-events-none" />
            <div class="w-full h-full rounded-full overflow-hidden border-[5px] border-[#1F565E] shadow-md bg-[#F2E7D3]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3.5 py-0.5 rounded-full bg-[#C86446] text-[#FAF4E8] text-[10px] font-bold uppercase tracking-wider">
              Mempelai Wanita
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3B2922]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#1F565E]">{{ bride.child_order }}</p>
            <p class="text-sm font-semibold text-[#3B2922]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#6B5449] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-bold text-[#C86446] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom (Arched Tile Frame) -->
        <article class="tegel-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-56 sm:w-64 sm:h-64">
            <div class="absolute -inset-3 rounded-full border-[3px] border-dashed border-[#DFA943] pointer-events-none" />
            <div class="w-full h-full rounded-full overflow-hidden border-[5px] border-[#C86446] shadow-md bg-[#F2E7D3]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3.5 py-0.5 rounded-full bg-[#1F565E] text-[#FAF4E8] text-[10px] font-bold uppercase tracking-wider">
              Mempelai Pria
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3B2922]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#1F565E]">{{ groom.child_order }}</p>
            <p class="text-sm font-semibold text-[#3B2922]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#6B5449] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-bold text-[#1F565E] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
