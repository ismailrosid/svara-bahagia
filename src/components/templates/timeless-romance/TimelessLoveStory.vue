<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="tr-story" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#FBF8F4]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="tr-reveal text-center space-y-3">
        <p class="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#869482]">
          Kisah Kami
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#342622]">
          Love Story
        </h2>
        <div class="w-14 h-px bg-[#C9969D] mx-auto" />
      </div>

      <div class="space-y-12">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="tr-reveal grid grid-cols-1 md:grid-cols-12 gap-7 items-center"
        >
          <div
            :class="[
              'md:col-span-6',
              idx % 2 === 1 ? 'md:order-2' : '',
            ]"
          >
            <div class="rounded-[24px] overflow-hidden border-[5px] border-white shadow-sm aspect-[16/11] bg-[#F6EFE8]">
              <img
                :src="story.photo_url"
                :alt="story.title"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div
            :class="[
              'md:col-span-6 space-y-3 px-2',
              idx % 2 === 1 ? 'md:order-1 md:text-right' : '',
            ]"
          >
            <span class="inline-block text-xs font-semibold uppercase tracking-[0.26em] text-[#C9969D]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#342622]">
              {{ story.title }}
            </h3>
            <p class="text-sm sm:text-base text-[#8A7872] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
