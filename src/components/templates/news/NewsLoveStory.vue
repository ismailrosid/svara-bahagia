<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="news-story" class="py-18 sm:py-26 px-5 sm:px-8 bg-[#FAF8F5]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="news-reveal border-b border-[#1A1817]/20 pb-4 flex items-baseline justify-between">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1A1817]">
          Kisah Perjalanan
        </h2>
        <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#7F8E7B]">
          FEATURE STORY
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="news-reveal flex flex-col space-y-4"
        >
          <div class="aspect-[4/3] bg-[#F3EFEA] border border-[#1A1817]/15 p-1.5 overflow-hidden">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="space-y-2">
            <div class="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E353B]">
              <span>{{ story.date_label }}</span>
              <span class="text-[#1A1817]/30">0{{ idx + 1 }}</span>
            </div>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#1A1817] leading-snug">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#4A4643] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
