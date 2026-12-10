<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="agwk-couple" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F9F6EE]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="agwk-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#68735B]">
          Mempelai
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#382F27]">
          Pasangan Mempelai
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        <!-- Bride -->
        <article class="agwk-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-t-full rounded-b-[28px] border border-[#C59B9B]/60 pointer-events-none" />
            <div class="w-full h-full rounded-t-full rounded-b-[24px] overflow-hidden border-[5px] border-[#F9F6EE] shadow-md bg-[#F1EBE0]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="text-[11px] font-semibold uppercase tracking-widest text-[#C28473]">
              Mempelai Wanita
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#382F27]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#68735B]">{{ bride.child_order }}</p>
            <p class="text-sm font-medium text-[#382F27]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#6D5D4E] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#68735B] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom -->
        <article class="agwk-reveal text-center space-y-5">
          <div class="relative mx-auto w-56 h-72">
            <div class="absolute -inset-2.5 rounded-t-full rounded-b-[28px] border border-[#8D9B84]/60 pointer-events-none" />
            <div class="w-full h-full rounded-t-full rounded-b-[24px] overflow-hidden border-[5px] border-[#F9F6EE] shadow-md bg-[#F1EBE0]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="text-[11px] font-semibold uppercase tracking-widest text-[#68735B]">
              Mempelai Pria
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#382F27]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#68735B]">{{ groom.child_order }}</p>
            <p class="text-sm font-medium text-[#382F27]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#6D5D4E] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#68735B] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
