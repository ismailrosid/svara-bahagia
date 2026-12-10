<script setup lang="ts">
import { Instagram } from 'lucide-vue-next'
import type { PersonProfile } from '@/types/invitation'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="bali-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6EE] text-[#23201D]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 bali-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B85A3A]">
          Mempelai Berbahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#23201D]">
          Dua Hati, Satu Harmoni
        </h2>
        <div
          class="flex justify-center text-[#C49A45]"
          v-html="RUPA_BALI_ASSETS.ornamentalDivider"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        <!-- Bride -->
        <article
          class="bali-reveal rounded-[28px] bg-[#EFE9DD]/75 border border-[#C49A45]/35 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-20px_rgba(35,32,29,0.18)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#C49A45]/55 to-[#5C4636]/25 mb-6"
          >
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>

          <span
            class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85A3A] mb-1"
          >
            Mempelai Wanita
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#23201D]">
            {{ bride.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#6F6B64] mt-3 leading-relaxed">
            {{ bride.child_order }}<br />
            <strong class="text-[#23201D]">{{ bride.father_name }}</strong> &amp;
            <strong class="text-[#23201D]">{{ bride.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#5C4636] mt-4 max-w-xs leading-relaxed">
            “{{ bride.bio }}”
          </p>
          <a
            v-if="bride.instagram"
            :href="`https://instagram.com/${bride.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6EE] border border-[#C49A45]/40 text-xs font-medium text-[#23201D] hover:bg-[#23201D] hover:text-[#FAF6EE] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ bride.instagram }}</span>
          </a>
        </article>

        <!-- Groom -->
        <article
          class="bali-reveal rounded-[28px] bg-[#EFE9DD]/75 border border-[#C49A45]/35 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-20px_rgba(35,32,29,0.18)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#C49A45]/55 to-[#5C4636]/25 mb-6"
          >
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>

          <span
            class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85A3A] mb-1"
          >
            Mempelai Pria
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#23201D]">
            {{ groom.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#6F6B64] mt-3 leading-relaxed">
            {{ groom.child_order }}<br />
            <strong class="text-[#23201D]">{{ groom.father_name }}</strong> &amp;
            <strong class="text-[#23201D]">{{ groom.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#5C4636] mt-4 max-w-xs leading-relaxed">
            “{{ groom.bio }}”
          </p>
          <a
            v-if="groom.instagram"
            :href="`https://instagram.com/${groom.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6EE] border border-[#C49A45]/40 text-xs font-medium text-[#23201D] hover:bg-[#23201D] hover:text-[#FAF6EE] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ groom.instagram }}</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
