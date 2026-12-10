<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'
import MulyoSectionHeading from './MulyoSectionHeading.vue'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="mulyo-story" class="py-20 sm:py-26 px-5 bg-[#F5EFE6]/70">
    <div class="max-w-4xl mx-auto space-y-14">
      <div class="mulyo-reveal">
        <MulyoSectionHeading
          eyebrow="Kisah Kami"
          title="Perjalanan Cinta"
          subtitle="Setiap langkah kecil membawa kami hingga ke titik indah ini."
        />
      </div>

      <div class="relative space-y-8 before:hidden md:before:block before:content-[''] before:absolute before:top-4 before:bottom-4 before:left-1/2 before:w-px before:bg-[#7C9070]/35">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="mulyo-reveal relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        >
          <!-- Dot marker on center line -->
          <span
            class="hidden md:block absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#D8A7B1] border-2 border-[#FAF6EF]"
          />

          <div
            :class="[
              'md:col-span-5',
              idx % 2 === 1 ? 'md:order-2 md:col-start-8' : '',
            ]"
          >
            <div class="rounded-2xl overflow-hidden border-4 border-white shadow-sm aspect-[4/3] bg-[#FAF6EF]">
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
              'md:col-span-5 rounded-[24px] bg-[#FAF6EF] border border-[#7C9070]/20 p-6 shadow-xs space-y-2',
              idx % 2 === 1 ? 'md:order-1 md:text-right' : 'md:col-start-8',
            ]"
          >
            <span class="inline-block text-xs font-semibold uppercase tracking-widest text-[#5F6F52]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#3D3028]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#7A6A5C] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
