<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { playSeomraHeroSequence } from '@/design-system/templates/seomra/seomra.animations'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  openingTitle: string
  heroPhotoUrl: string
}>()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  playSeomraHeroSequence(heroRef.value)
})
</script>

<template>
  <section
    id="seomra-hero"
    ref="heroRef"
    class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-8 flex items-center justify-center bg-[#F8F7F3] text-[#171717] overflow-hidden"
  >
    <!-- Subtle Geometric Architectural Border -->
    <div
      class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#DED7CC]"
      aria-hidden="true"
    />

    <div
      class="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center"
    >
      <!-- Asymmetric Left Column: Editorial Typography -->
      <div class="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left space-y-3 sm:space-y-5">
        <div class="seomra-hero-stagger flex items-center justify-center lg:justify-start gap-3 text-[11px] uppercase tracking-[0.28em] text-[#75685D]">
          <span>Editorial Wedding</span>
          <span class="w-8 h-px bg-[#A99B8B]" />
          <span>2027</span>
        </div>

        <h1 class="seomra-hero-stagger font-serif text-3xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-tight text-[#171717]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#A99B8B]">&amp;</span>
          {{ groomNickname }}
        </h1>

        <p class="seomra-hero-stagger font-serif italic text-base sm:text-xl text-[#75685D] max-w-md mx-auto lg:mx-0">
          “{{ openingTitle }}”
        </p>

        <div class="seomra-hero-stagger pt-1 flex items-center justify-center lg:justify-start gap-4">
          <span class="px-4 py-2 border border-[#292929] text-xs font-medium uppercase tracking-[0.22em] text-[#171717]">
            {{ weddingDate }}
          </span>
        </div>
      </div>

      <!-- Asymmetric Right Column: Architectural Framed Portrait -->
      <div class="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
        <div
          class="seomra-hero-image relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-md lg:aspect-[4/5] p-2 sm:p-3 border border-[#DED7CC] bg-[#F1EEE7]"
        >
          <img
            :src="heroPhotoUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
          <span
            class="hidden sm:block absolute -bottom-3 -left-3 bg-[#171717] text-[#F8F7F3] px-3 py-1 text-[10px] uppercase tracking-[0.25em]"
          >
            Seomra • Space
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
