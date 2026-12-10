<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { WeddingInvitationData } from '@/types/invitation'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyGentleParallax } from '@/design-system/global/animation-presets'
import MulyoLivingEnvironment from './MulyoLivingEnvironment.vue'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'
import MulyoButton from './MulyoButton.vue'
import { ArrowDown } from 'lucide-vue-next'

gsap.registerPlugin(ScrollTrigger)

defineProps<{
  invitation: WeddingInvitationData
}>()

const heroSectionRef = ref<HTMLElement | null>(null)
const photoParallaxRef = ref<HTMLElement | null>(null)
const { prefersReducedMotion } = useReducedMotion()
let ctx: gsap.Context | null = null

const scrollToNext = () => {
  const el = document.getElementById('mulyo-couple')
  if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion.value ? 'auto' : 'smooth' })
  }
}

onMounted(() => {
  if (prefersReducedMotion.value || !heroSectionRef.value) return
  ctx = gsap.context(() => {
    applyGentleParallax(photoParallaxRef.value, heroSectionRef.value, -8)
  }, heroSectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <section
    id="mulyo-hero"
    ref="heroSectionRef"
    class="relative min-h-[100dvh] pt-12 pb-28 sm:py-20 lg:py-0 px-5 sm:px-8 flex items-center overflow-hidden bg-[#FAF6EF]"
  >
    <!-- Living Garden Environment Layers (Softly Behind Split-Screen) -->
    <MulyoLivingEnvironment
      show-landscape
      show-carved-corners
      :show-falling-leaves="false"
      class="opacity-55 lg:opacity-65"
    />

    <div class="relative z-10 mx-auto max-w-6xl w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left (Desktop) / Top (Mobile): Large Wedding Photograph in Ornamental Arch -->
        <div class="lg:col-span-6 flex justify-center">
          <div
            ref="photoParallaxRef"
            class="mulyo-hero-photo relative w-72 h-96 sm:w-88 sm:h-[460px] lg:w-full lg:max-w-[440px] lg:h-[560px]"
          >
            <!-- Outer Antique Gold & Sage Ornamental Frames -->
            <div
              class="hidden sm:block absolute -inset-3.5 rounded-t-full rounded-b-[44px] border border-[#C5A059]/55 pointer-events-none"
            />
            <div
              class="absolute -inset-2 rounded-t-full rounded-b-[38px] border border-[#7C9070]/40 pointer-events-none"
            />

            <div
              class="w-full h-full rounded-t-full rounded-b-[34px] overflow-hidden border-[5px] border-white shadow-[0_26px_60px_-20px_rgba(61,48,40,0.24)] bg-[#F3ECE0]"
            >
              <img
                :src="invitation.hero_photo_url"
                :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <!-- Right (Desktop) / Bottom (Mobile): Editorial Invitation Composition -->
        <div class="lg:col-span-6 text-center lg:text-left space-y-6">
          <div
            class="mulyo-hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#C5A059]/45 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5F6F52]"
          >
            {{ invitation.opening_title }}
          </div>

          <h1
            class="mulyo-hero-stagger font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold text-[#3D3028] leading-[1.08] italic"
          >
            {{ invitation.bride.nickname }}
            <span class="block sm:inline text-3xl sm:text-4xl lg:text-5xl font-normal not-italic text-[#D8A7B1] mx-1">
              &amp;
            </span>
            {{ invitation.groom.nickname }}
          </h1>

          <div class="mulyo-hero-stagger flex justify-center lg:justify-start">
            <MulyoFloralOrnament variant="divider" class="mx-0!" />
          </div>

          <p
            class="mulyo-hero-stagger text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#5F6F52]"
          >
            {{ invitation.wedding_date_display }}
          </p>

          <p
            class="mulyo-hero-stagger text-sm sm:text-base text-[#7A6A5C] max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            {{ invitation.opening_subtitle }}
          </p>

          <div class="mulyo-hero-stagger pt-2 flex justify-center lg:justify-start">
            <MulyoButton variant="outline" @click="scrollToNext">
              Lihat Detail Acara
              <ArrowDown class="w-4 h-4" />
            </MulyoButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
