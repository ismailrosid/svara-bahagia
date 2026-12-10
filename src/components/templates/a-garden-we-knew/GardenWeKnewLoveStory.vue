<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="agwk-story" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F9F6EE]">
    <div class="max-w-4xl mx-auto space-y-14">
      <div class="agwk-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#68735B]">
          Jejak Kenangan
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#382F27]">
          Kisah Perjalanan Kami
        </h2>
      </div>

      <div class="space-y-10">
        <article
          v-for="(story, idx) in stories"
          :key="story.id"
          class="agwk-reveal grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        >
          <div :class="['md:col-span-5', idx % 2 === 1 ? 'md:order-2' : '']">
            <div class="rounded-2xl overflow-hidden border-[4px] border-[#F1EBE0] shadow-xs aspect-[4/3] bg-[#F1EBE0]">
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
              'md:col-span-7 rounded-[24px] bg-[#F1EBE0]/85 border border-[#8D9B84]/30 p-6 space-y-2',
              idx % 2 === 1 ? 'md:order-1 md:text-right' : '',
            ]"
          >
            <span class="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C28473]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#382F27]">
              {{ story.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#6D5D4E] leading-relaxed">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
