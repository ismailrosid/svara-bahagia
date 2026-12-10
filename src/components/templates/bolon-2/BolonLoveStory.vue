<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="bolon-story" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF6EE]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="bolon-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
          Perjalanan Cinta
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Kisah Kasih Kami
        </h2>
        <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
        <article
          v-for="story in stories"
          :key="story.id"
          class="bolon-reveal rounded-2xl bg-[#F2EAD9] border border-[#C49A45]/45 overflow-hidden shadow-xs flex flex-col"
        >
          <div class="aspect-[4/3] overflow-hidden bg-[#1C1917]">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="p-6 space-y-2 flex-1">
            <span class="inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-[#7A1E24]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#5C4033] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
