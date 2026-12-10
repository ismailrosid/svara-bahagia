<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F1EEE7] text-[#171717]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="border-b border-[#DED7CC] pb-6 seomra-reveal">
        <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#75685D]">
          05 • Linimasa Cerita
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] mt-1">
          Perjalanan Dua Cerita
        </h2>
      </div>

      <div class="relative border-l border-[#A99B8B]/50 pl-6 sm:pl-10 space-y-12">
        <article
          v-for="story in stories"
          :key="story.id"
          class="seomra-reveal relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        >
          <!-- Timeline Marker -->
          <span
            class="absolute -left-[29px] sm:-left-[45px] top-2 w-2.5 h-2.5 bg-[#171717] border-2 border-[#F1EEE7]"
          />

          <div class="md:col-span-5 aspect-[4/3] border border-[#DED7CC] p-1.5 bg-[#F8F7F3] overflow-hidden">
            <img
              :src="story.photo_url"
              :alt="story.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div class="md:col-span-7 space-y-2.5">
            <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">
              {{ story.date_label }}
            </p>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#171717]">
              {{ story.title }}
            </h3>
            <p class="text-sm sm:text-base leading-relaxed text-[#75685D]">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
