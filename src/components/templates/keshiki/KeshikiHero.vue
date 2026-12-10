<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CalendarDays, Flower2 } from 'lucide-vue-next'
import KeshikiEnvironment from './KeshikiEnvironment.vue'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'
import { playKeshikiHeroSequence } from '@/design-system/templates/keshiki/keshiki.animations'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  openingTitle: string
  heroPhotoUrl: string
}>()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  playKeshikiHeroSequence(heroRef.value)
})
</script>

<template>
  <section
    id="keshiki-hero"
    ref="heroRef"
    class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center overflow-hidden bg-[#FBF8F1]"
  >
    <KeshikiEnvironment mode="spring" />

    <div
      class="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center"
    >
      <!-- Scenic Framed Portrait -->
      <div class="lg:col-span-6 flex justify-center keshiki-hero-stagger">
        <div
          class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-[24px] lg:rounded-[32px] p-2 lg:p-2.5 bg-gradient-to-b from-[#E8B7BE]/45 via-[#F4EFE4] to-[#8FA189]/40 shadow-[0_28px_60px_-20px_rgba(43,41,39,0.22)]"
        >
          <div class="w-full h-full rounded-[18px] lg:rounded-[24px] overflow-hidden bg-[#F4EFE4]">
            <img
              :src="heroPhotoUrl"
              :alt="`${brideNickname} & ${groomNickname}`"
              class="w-full h-full object-cover"
            />
          </div>
          <div
            class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#2B2927] text-[#FBF8F1] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#E8B7BE]/50 shadow-md flex items-center gap-1.5"
          >
            <Flower2 class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E8B7BE]" />
            <span>Keshiki • Scenic Romance</span>
          </div>
        </div>
      </div>

      <!-- Editorial Typography -->
      <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
        <p class="keshiki-hero-stagger text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#53654C]">
          The Wedding Of
        </p>

        <h1 class="keshiki-hero-stagger font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#2B2927]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#C98C96]">&amp;</span>
          {{ groomNickname }}
        </h1>

        <p class="keshiki-hero-stagger font-serif italic text-base sm:text-xl text-[#736D65]">
          “{{ openingTitle }}”
        </p>

        <div
          class="keshiki-hero-stagger flex justify-center lg:justify-start text-[#C98C96]"
          v-html="KESHIKI_ASSETS.botanicalDivider"
        />

        <div
          class="keshiki-hero-stagger inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#F4EFE4]/95 border border-[#8FA189]/40 text-xs sm:text-sm font-semibold text-[#2B2927]"
        >
          <CalendarDays class="w-4 h-4 text-[#B77363]" />
          <span>{{ weddingDate }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
