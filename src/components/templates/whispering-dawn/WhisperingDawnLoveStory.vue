<script setup lang="ts">
import type { LoveStoryItem } from '@/types/invitation'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section class="py-20 sm:py-28 px-4 sm:px-6 bg-[#E9D7B9]/30 text-[#59634F]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-3 dawn-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#A39383]">
          Kisah Cinta Kami
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#59634F]">
          Langkah Menuju Cahaya Pagi
        </h2>
        <div
          class="flex justify-center text-[#D9AFA8]"
          v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
        />
      </div>

      <div class="space-y-8">
        <article
          v-for="(story, index) in stories"
          :key="story.id"
          class="dawn-reveal rounded-[28px] bg-[#FAF6EF] border border-[#A7B19A]/30 overflow-hidden shadow-[0_18px_40px_-22px_rgba(89,99,79,0.14)] grid grid-cols-1 md:grid-cols-12"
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
            <span class="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9AFA8]">
              {{ story.date_label }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#59634F]">
              {{ story.title }}
            </h3>
            <p class="text-sm sm:text-base leading-relaxed text-[#A39383]">
              {{ story.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
