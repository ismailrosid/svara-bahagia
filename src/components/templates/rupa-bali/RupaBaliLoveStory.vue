<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section class="py-20 sm:py-28 px-4 sm:px-6 bg-[#EFE9DD]/70 text-[#23201D]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 bali-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B85A3A]">
          Jejak Kisah Kami
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#23201D]">
          Perjalanan Menuju Pelaminan
        </h2>
        <div
          class="flex justify-center text-[#C49A45]"
          v-html="RUPA_BALI_ASSETS.ornamentalDivider"
        />
      </div>

      <div class="space-y-8">
        <article
          v-for="(story, index) in stories"
          :key="story.id"
          class="bali-reveal rounded-[28px] bg-[#FAF6EE] border border-[#C49A45]/35 overflow-hidden shadow-[0_18px_40px_-20px_rgba(35,32,29,0.16)] grid grid-cols-1 md:grid-cols-12"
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
            <span
              class="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85A3A]"
            >
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#23201D]">
              {{ story.title }}
            </h3>
            <p class="text-sm sm:text-base leading-relaxed text-[#5C4636]">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
