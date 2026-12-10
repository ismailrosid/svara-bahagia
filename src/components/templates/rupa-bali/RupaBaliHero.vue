<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CalendarDays, Sparkles } from 'lucide-vue-next'
import RupaBaliEnvironment from './RupaBaliEnvironment.vue'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'
import { playRupaBaliHeroSequence } from '@/design-system/templates/rupa-bali/rupaBali.animations'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  openingTitle: string
  heroPhotoUrl: string
}>()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  playRupaBaliHeroSequence(heroRef.value)
})
</script>

<template>
  <section
    id="bali-hero"
    ref="heroRef"
    class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center overflow-hidden bg-[#FAF6EE]"
  >
    <RupaBaliEnvironment mode="morning" />

    <div
      class="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center"
    >
      <!-- Architectural Framed Portrait -->
      <div class="lg:col-span-6 flex justify-center bali-hero-stagger">
        <div
          class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-t-full rounded-b-[24px] lg:rounded-b-[28px] p-2 lg:p-2.5 bg-gradient-to-b from-[#C49A45]/50 via-[#EFE9DD] to-[#5C4636]/30 shadow-[0_28px_60px_-18px_rgba(35,32,29,0.28)]"
        >
          <div class="w-full h-full rounded-t-full rounded-b-[18px] lg:rounded-b-[20px] overflow-hidden bg-[#EFE9DD]">
            <img
              :src="heroPhotoUrl"
              :alt="`${brideNickname} & ${groomNickname}`"
              class="w-full h-full object-cover"
            />
          </div>
          <!-- Floating Island Heritage Badge -->
          <div
            class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#23201D] text-[#FAF6EE] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#C49A45]/50 shadow-md flex items-center gap-1.5"
          >
            <Sparkles class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C49A45]" />
            <span>Rupa Bali • Island Heritage</span>
          </div>
        </div>
      </div>

      <!-- Editorial Typography -->
      <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
        <p
          class="bali-hero-stagger text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#B85A3A]"
        >
          The Wedding Celebration
        </p>

        <h1
          class="bali-hero-stagger font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#23201D]"
        >
          {{ brideNickname }}
          <span class="italic font-normal text-[#C49A45]">&amp;</span>
          {{ groomNickname }}
        </h1>

        <p
          class="bali-hero-stagger font-serif italic text-base sm:text-xl text-[#5C4636]"
        >
          “{{ openingTitle }}”
        </p>

        <div
          class="bali-hero-stagger flex justify-center lg:justify-start text-[#C49A45]"
          v-html="RUPA_BALI_ASSETS.ornamentalDivider"
        />

        <div
          class="bali-hero-stagger inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#EFE9DD]/90 border border-[#C49A45]/40 text-xs sm:text-sm font-semibold text-[#23201D]"
        >
          <CalendarDays class="w-4 h-4 text-[#B85A3A]" />
          <span>{{ weddingDate }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
