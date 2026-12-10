<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CalendarDays, Feather } from 'lucide-vue-next'
import LettersBloomEnvironment from './LettersBloomEnvironment.vue'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'
import { playLettersBloomHeroSequence } from '@/design-system/templates/letters-bloom/lettersBloom.animations'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  openingTitle: string
  heroPhotoUrl: string
}>()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  playLettersBloomHeroSequence(heroRef.value)
})
</script>

<template>
  <section
    id="bloom-hero"
    ref="heroRef"
    class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center overflow-hidden bg-[#FAF6F0]"
  >
    <LettersBloomEnvironment mode="ivory" />

    <div
      class="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center"
    >
      <!-- Stationery Framed Portrait -->
      <div class="lg:col-span-6 flex justify-center bloom-hero-stagger">
        <div
          class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-[24px] lg:rounded-[32px] p-2 lg:p-2.5 bg-gradient-to-b from-[#F3D5DE]/65 via-[#FAF6F0] to-[#C98C96]/40 shadow-[0_28px_60px_-20px_rgba(94,35,43,0.24)]"
        >
          <div class="w-full h-full rounded-[18px] lg:rounded-[24px] overflow-hidden bg-[#F4ECE3]">
            <img
              :src="heroPhotoUrl"
              :alt="`${brideNickname} & ${groomNickname}`"
              class="w-full h-full object-cover"
            />
          </div>
          <div
            class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#5E232B] text-[#FAF6F0] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#F3D5DE]/50 shadow-md flex items-center gap-1.5"
          >
            <Feather class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F3D5DE]" />
            <span>Letters in Bloom</span>
          </div>
        </div>
      </div>

      <!-- Editorial Typography -->
      <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
        <p class="bloom-hero-stagger text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
          The Wedding Issue
        </p>

        <h1 class="bloom-hero-stagger font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#272223]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#C98C96]">&amp;</span>
          {{ groomNickname }}
        </h1>

        <p class="bloom-hero-stagger font-serif italic text-base sm:text-xl text-[#7A6B69]">
          “{{ openingTitle }}”
        </p>

        <div
          class="bloom-hero-stagger flex justify-center lg:justify-start text-[#C98C96]"
          v-html="LETTERS_BLOOM_ASSETS.letterFlourish"
        />

        <div
          class="bloom-hero-stagger inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#F4ECE3]/95 border border-[#C98C96]/40 text-xs sm:text-sm font-semibold text-[#272223]"
        >
          <CalendarDays class="w-4 h-4 text-[#5E232B]" />
          <span>{{ weddingDate }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
