<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="rx-story" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#FDFCFA]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="rx-reveal flex items-baseline justify-between border-b border-[#181716]/15 pb-4">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#181716]">
          Our Story
        </h2>
        <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#7D7268]">
          TIMELINE
        </span>
      </div>

      <div class="space-y-14">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="rx-reveal grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div :class="['md:col-span-6', idx % 2 === 1 ? 'md:order-2' : '']">
            <div class="aspect-[16/10] overflow-hidden bg-[#EAE3D8]">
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
              'md:col-span-6 space-y-3',
              idx % 2 === 1 ? 'md:order-1 md:text-right' : '',
            ]"
          >
            <span class="text-xs font-semibold uppercase tracking-[0.28em] text-[#5E232B]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#181716]">
              {{ story.title }}
            </h3>
            <p class="text-sm text-[#7D7268] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
