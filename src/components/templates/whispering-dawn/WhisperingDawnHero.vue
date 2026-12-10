<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CalendarDays, Sun } from 'lucide-vue-next'
import WhisperingDawnEnvironment from './WhisperingDawnEnvironment.vue'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'
import { playWhisperingDawnHeroSequence } from '@/design-system/templates/whispering-dawn/whisperingDawn.animations'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  openingTitle: string
  heroPhotoUrl: string
}>()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  playWhisperingDawnHeroSequence(heroRef.value)
})
</script>

<template>
  <section
    id="dawn-hero"
    ref="heroRef"
    class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center overflow-hidden bg-[#FAF6EF]"
  >
    <WhisperingDawnEnvironment mode="dawn" />

    <div
      class="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center"
    >
      <!-- Sunrise Garden Framed Portrait -->
      <div class="lg:col-span-6 flex justify-center dawn-hero-stagger">
        <div
          class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-t-full rounded-b-[24px] lg:rounded-b-[32px] p-2 lg:p-2.5 bg-gradient-to-b from-[#E9D7B9]/65 via-[#FAF6EF] to-[#A7B19A]/40 shadow-[0_28px_60px_-20px_rgba(89,99,79,0.22)]"
        >
          <div class="w-full h-full rounded-t-full rounded-b-[18px] lg:rounded-b-[24px] overflow-hidden bg-[#FAF6EF]">
            <img
              :src="heroPhotoUrl"
              :alt="`${brideNickname} & ${groomNickname}`"
              class="w-full h-full object-cover"
            />
          </div>
          <div
            class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#59634F] text-[#FAF6EF] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#E9D7B9]/55 shadow-md flex items-center gap-1.5"
          >
            <Sun class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E9D7B9]" />
            <span>Whispering Dawn</span>
          </div>
        </div>
      </div>

      <!-- Editorial Typography -->
      <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
        <p class="dawn-hero-stagger text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#A39383]">
          The First Light Celebration
        </p>

        <h1 class="dawn-hero-stagger font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#59634F]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#D9AFA8]">&amp;</span>
          {{ groomNickname }}
        </h1>

        <p class="dawn-hero-stagger font-serif italic text-base sm:text-xl text-[#A39383]">
          “{{ openingTitle }}”
        </p>

        <div
          class="dawn-hero-stagger flex justify-center lg:justify-start text-[#D9AFA8]"
          v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
        />

        <div
          class="dawn-hero-stagger inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#E9D7B9]/40 border border-[#A7B19A]/45 text-xs sm:text-sm font-semibold text-[#59634F]"
        >
          <CalendarDays class="w-4 h-4 text-[#A39383]" />
          <span>{{ weddingDate }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
