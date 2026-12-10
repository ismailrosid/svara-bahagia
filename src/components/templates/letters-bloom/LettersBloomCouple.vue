<script setup lang="ts">
import { Instagram } from 'lucide-vue-next'
import type { PersonProfile } from '@/types/invitation'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="bloom-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6F0] text-[#272223]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 bloom-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
          Mempelai Berbahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#272223]">
          Dua Penulis Kisah Abadi
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="LETTERS_BLOOM_ASSETS.letterFlourish"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        <!-- Bride -->
        <article
          class="bloom-reveal rounded-[28px] bg-[#F4ECE3]/80 border border-[#C98C96]/35 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(94,35,43,0.16)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-[26px] p-1.5 bg-gradient-to-b from-[#F3D5DE] to-[#C98C96]/45 mb-6"
          >
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover rounded-[20px]"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E232B] mb-1">
            Mempelai Wanita
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#272223]">
            {{ bride.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#7A6B69] mt-3 leading-relaxed">
            {{ bride.child_order }}<br />
            <strong class="text-[#272223]">{{ bride.father_name }}</strong> &amp;
            <strong class="text-[#272223]">{{ bride.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#5E232B] mt-4 max-w-xs leading-relaxed">
            “{{ bride.bio }}”
          </p>
          <a
            v-if="bride.instagram"
            :href="`https://instagram.com/${bride.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6F0] border border-[#C98C96]/40 text-xs font-medium text-[#272223] hover:bg-[#5E232B] hover:text-[#FAF6F0] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ bride.instagram }}</span>
          </a>
        </article>

        <!-- Groom -->
        <article
          class="bloom-reveal rounded-[28px] bg-[#F4ECE3]/80 border border-[#C98C96]/35 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(94,35,43,0.16)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-[26px] p-1.5 bg-gradient-to-b from-[#F3D5DE] to-[#C98C96]/45 mb-6"
          >
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover rounded-[20px]"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E232B] mb-1">
            Mempelai Pria
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#272223]">
            {{ groom.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#7A6B69] mt-3 leading-relaxed">
            {{ groom.child_order }}<br />
            <strong class="text-[#272223]">{{ groom.father_name }}</strong> &amp;
            <strong class="text-[#272223]">{{ groom.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#5E232B] mt-4 max-w-xs leading-relaxed">
            “{{ groom.bio }}”
          </p>
          <a
            v-if="groom.instagram"
            :href="`https://instagram.com/${groom.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6F0] border border-[#C98C96]/40 text-xs font-medium text-[#272223] hover:bg-[#5E232B] hover:text-[#FAF6F0] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ groom.instagram }}</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
