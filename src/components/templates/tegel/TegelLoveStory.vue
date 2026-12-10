<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="tegel-story" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF4E8]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="tegel-reveal text-center space-y-2.5">
        <span class="text-[11px] font-bold uppercase tracking-[0.28em] text-[#C86446]">
          Kisah Kami
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2922]">
          Potongan Cerita &amp; Waktu
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="tegel-reveal rounded-[24px] bg-[#F2E7D3] border-2 border-[#3B2922]/15 overflow-hidden shadow-xs flex flex-col"
        >
          <div class="aspect-[4/3] overflow-hidden bg-[#3B2922]">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="p-6 space-y-2 flex-1">
            <span
              class="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#FAF4E8]"
              :style="{
                backgroundColor: idx === 0 ? '#1F565E' : idx === 1 ? '#C86446' : '#3B2922',
              }"
            >
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#3B2922]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#6B5449] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
