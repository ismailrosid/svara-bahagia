<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="bolon-couple" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF6EE]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="bolon-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
          Mempelai
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Putra &amp; Putri Terbaik Keluarga
        </h2>
        <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        <!-- Bride -->
        <article class="bolon-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-2xl border-2 border-[#7A1E24]/50 pointer-events-none" />
            <div class="w-full h-full rounded-xl overflow-hidden border-[4px] border-[#1C1917] shadow-md bg-[#F2EAD9]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3 py-0.5 rounded-lg bg-[#7A1E24]/10 text-[11px] font-semibold text-[#7A1E24]">
              Mempelai Wanita
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#5C4033]">{{ bride.child_order }}</p>
            <p class="text-sm font-semibold text-[#1C1917]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#5C4033] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#7A1E24] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom -->
        <article class="bolon-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-2xl border-2 border-[#C49A45]/70 pointer-events-none" />
            <div class="w-full h-full rounded-xl overflow-hidden border-[4px] border-[#1C1917] shadow-md bg-[#F2EAD9]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="inline-block px-3 py-0.5 rounded-lg bg-[#C49A45]/20 text-[11px] font-semibold text-[#5C4033]">
              Mempelai Pria
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#5C4033]">{{ groom.child_order }}</p>
            <p class="text-sm font-semibold text-[#1C1917]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#5C4033] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#7A1E24] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
