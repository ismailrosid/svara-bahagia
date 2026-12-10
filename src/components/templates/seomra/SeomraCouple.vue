<script setup lang="ts">
import { Instagram } from 'lucide-vue-next'
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="seomra-couple" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F7F3] text-[#171717]">
    <div class="max-w-6xl mx-auto space-y-14">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DED7CC] pb-6 seomra-reveal">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#75685D]">
            03 • Mempelai
          </p>
          <h2 class="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] mt-1">
            Profil Kedua Mempelai
          </h2>
        </div>
        <p class="text-xs uppercase tracking-[0.24em] text-[#A99B8B]">
          With Family Blessings
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        <!-- Bride -->
        <article class="seomra-reveal space-y-6">
          <div class="aspect-[4/5] p-2.5 border border-[#DED7CC] bg-[#F1EEE7] overflow-hidden">
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
            />
          </div>
          <div class="space-y-2.5">
            <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">
              The Bride
            </p>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#171717]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs sm:text-sm text-[#75685D] leading-relaxed">
              {{ bride.child_order }} <strong class="text-[#171717]">{{ bride.father_name }}</strong> &amp;
              <strong class="text-[#171717]">{{ bride.mother_name }}</strong>
            </p>
            <p class="font-serif italic text-sm text-[#292929] leading-relaxed">
              “{{ bride.bio }}”
            </p>
            <a
              v-if="bride.instagram"
              :href="`https://instagram.com/${bride.instagram.replace('@', '')}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#171717] border-b border-[#171717]/40 pb-0.5 hover:text-[#75685D] transition-colors"
            >
              <Instagram class="w-3.5 h-3.5" />
              <span>{{ bride.instagram }}</span>
            </a>
          </div>
        </article>

        <!-- Groom -->
        <article class="seomra-reveal space-y-6 md:pt-12">
          <div class="aspect-[4/5] p-2.5 border border-[#DED7CC] bg-[#F1EEE7] overflow-hidden">
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
            />
          </div>
          <div class="space-y-2.5">
            <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">
              The Groom
            </p>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#171717]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs sm:text-sm text-[#75685D] leading-relaxed">
              {{ groom.child_order }} <strong class="text-[#171717]">{{ groom.father_name }}</strong> &amp;
              <strong class="text-[#171717]">{{ groom.mother_name }}</strong>
            </p>
            <p class="font-serif italic text-sm text-[#292929] leading-relaxed">
              “{{ groom.bio }}”
            </p>
            <a
              v-if="groom.instagram"
              :href="`https://instagram.com/${groom.instagram.replace('@', '')}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#171717] border-b border-[#171717]/40 pb-0.5 hover:text-[#75685D] transition-colors"
            >
              <Instagram class="w-3.5 h-3.5" />
              <span>{{ groom.instagram }}</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
