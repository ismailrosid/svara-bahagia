<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="gj-story" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FBF9F2]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="gj-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#789268]">
          Kisah Kami
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#213526]">
          Tumbuh Bersama di Setiap Musim
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="gj-reveal rounded-[28px] bg-[#F2F5EC] border border-[#8DAE78]/30 overflow-hidden shadow-xs flex flex-col"
        >
          <div class="aspect-[4/3] overflow-hidden bg-[#FBF9F2]">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="p-6 space-y-2 flex-1">
            <span
              class="inline-block px-3 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider text-[#213526]"
              :style="{
                backgroundColor: idx === 0 ? '#F4D37E80' : idx === 1 ? '#F09E8C66' : '#E0A3B066',
              }"
            >
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#213526]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#556B58] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
