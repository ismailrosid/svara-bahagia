<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section class="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EFE4]/75 text-[#2B2927]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 keshiki-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#53654C]">
          Kisah Cinta Kami
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#2B2927]">
          Musim yang Membawa Kami Bersama
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="KESHIKI_ASSETS.botanicalDivider"
        />
      </div>

      <div class="space-y-8">
        <article
          v-for="(story, index) in stories"
          :key="story.id"
          class="keshiki-reveal rounded-[28px] bg-[#FBF8F1] border border-[#8FA189]/30 overflow-hidden shadow-[0_18px_40px_-22px_rgba(43,41,39,0.14)] grid grid-cols-1 md:grid-cols-12"
        >
          <div
            class="md:col-span-5 h-60 md:h-auto overflow-hidden"
            :class="index % 2 === 1 ? 'md:order-2' : ''"
          >
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div
            class="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-3"
            :class="index % 2 === 1 ? 'md:order-1' : ''"
          >
            <span class="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77363]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2B2927]">
              {{ story.title }}
            </h3>
            <p class="text-sm sm:text-base leading-relaxed text-[#736D65]">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
