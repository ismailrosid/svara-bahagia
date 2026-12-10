<script setup lang="ts">
import { Instagram } from 'lucide-vue-next'
import type { PersonProfile } from '@/types/invitation'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="dawn-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6EF] text-[#59634F]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 dawn-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#A39383]">
          Mempelai Berbahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#59634F]">
          Dua Hati Menyambut Fajar
        </h2>
        <div
          class="flex justify-center text-[#D9AFA8]"
          v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        <!-- Bride -->
        <article
          class="dawn-reveal rounded-[28px] bg-[#E9D7B9]/25 border border-[#A7B19A]/30 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(89,99,79,0.14)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#EBC9B8]/70 to-[#A7B19A]/45 mb-6"
          >
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A39383] mb-1">
            Mempelai Wanita
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#59634F]">
            {{ bride.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#A39383] mt-3 leading-relaxed">
            {{ bride.child_order }}<br />
            <strong class="text-[#59634F]">{{ bride.father_name }}</strong> &amp;
            <strong class="text-[#59634F]">{{ bride.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#59634F] mt-4 max-w-xs leading-relaxed">
            “{{ bride.bio }}”
          </p>
          <a
            v-if="bride.instagram"
            :href="`https://instagram.com/${bride.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6EF] border border-[#A7B19A]/40 text-xs font-medium text-[#59634F] hover:bg-[#59634F] hover:text-[#FAF6EF] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ bride.instagram }}</span>
          </a>
        </article>

        <!-- Groom -->
        <article
          class="dawn-reveal rounded-[28px] bg-[#E9D7B9]/25 border border-[#A7B19A]/30 p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_18px_45px_-22px_rgba(89,99,79,0.14)]"
        >
          <div
            class="w-48 h-60 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#EBC9B8]/70 to-[#A7B19A]/45 mb-6"
          >
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>

          <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A39383] mb-1">
            Mempelai Pria
          </span>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#59634F]">
            {{ groom.full_name }}
          </h3>
          <p class="text-xs sm:text-sm text-[#A39383] mt-3 leading-relaxed">
            {{ groom.child_order }}<br />
            <strong class="text-[#59634F]">{{ groom.father_name }}</strong> &amp;
            <strong class="text-[#59634F]">{{ groom.mother_name }}</strong>
          </p>
          <p class="text-xs sm:text-sm italic text-[#59634F] mt-4 max-w-xs leading-relaxed">
            “{{ groom.bio }}”
          </p>
          <a
            v-if="groom.instagram"
            :href="`https://instagram.com/${groom.instagram.replace('@', '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6EF] border border-[#A7B19A]/40 text-xs font-medium text-[#59634F] hover:bg-[#59634F] hover:text-[#FAF6EF] transition-colors"
          >
            <Instagram class="w-3.5 h-3.5" />
            <span>{{ groom.instagram }}</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
