<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="mt-story" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF8F3]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="mt-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#647056]">
          Our Journey
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#2B3E31]">
          Jejak Langkah Kami
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
        <article
          v-for="story in stories"
          :key="story.id"
          class="mt-reveal rounded-[24px] bg-[#ECEEEB] border border-[#7F917B]/25 overflow-hidden shadow-xs flex flex-col"
        >
          <div class="aspect-[4/3] overflow-hidden bg-[#2B3E31]">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="p-6 space-y-2 flex-1">
            <span class="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#647056]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#2B3E31]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#767C7A] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
