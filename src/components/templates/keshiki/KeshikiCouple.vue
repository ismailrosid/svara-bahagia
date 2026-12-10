<script setup lang="ts">
import { Instagram } from 'lucide-vue-next'
import type { PersonProfile } from '@/types/invitation'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="keshiki-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FBF8F1] text-[#2B2927]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 keshiki-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#53654C]">
          Mempelai Berbahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#2B2927]">
          Putra &amp; Putri Pilihan
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="KESHIKI_ASSETS.botanicalDivider"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        <!-- Bride -->
        <article
          class="keshiki-reveal rounded-[28px] bg-[#F4EFE4]/80 border border-[#8FA189]/30 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(43,41,39,0.14)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-full p-1.5 bg-gradient-to-b from-[#E8B7BE]/65 to-[#8FA189]/45 mb-6"
          >
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover rounded-full"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B77363] mb-1">
            Mempelai Wanita
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2B2927]">
            {{ bride.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#736D65] mt-3 leading-relaxed">
            {{ bride.child_order }}<br />
            <strong class="text-[#2B2927]">{{ bride.father_name }}</strong> &amp;
            <strong class="text-[#2B2927]">{{ bride.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#53654C] mt-4 max-w-xs leading-relaxed">
            “{{ bride.bio }}”
          </p>
          <a
            v-if="bride.instagram"
            :href="`https://instagram.com/${bride.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FBF8F1] border border-[#8FA189]/40 text-xs font-medium text-[#2B2927] hover:bg-[#53654C] hover:text-[#FBF8F1] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ bride.instagram }}</span>
          </a>
        </article>

        <!-- Groom -->
        <article
          class="keshiki-reveal rounded-[28px] bg-[#F4EFE4]/80 border border-[#8FA189]/30 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(43,41,39,0.14)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-full p-1.5 bg-gradient-to-b from-[#E8B7BE]/65 to-[#8FA189]/45 mb-6"
          >
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover rounded-full"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B77363] mb-1">
            Mempelai Pria
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2B2927]">
            {{ groom.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#736D65] mt-3 leading-relaxed">
            {{ groom.child_order }}<br />
            <strong class="text-[#2B2927]">{{ groom.father_name }}</strong> &amp;
            <strong class="text-[#2B2927]">{{ groom.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#53654C] mt-4 max-w-xs leading-relaxed">
            “{{ groom.bio }}”
          </p>
          <a
            v-if="groom.instagram"
            :href="`https://instagram.com/${groom.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FBF8F1] border border-[#8FA189]/40 text-xs font-medium text-[#2B2927] hover:bg-[#53654C] hover:text-[#FBF8F1] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ groom.instagram }}</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
