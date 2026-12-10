<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { usePublicContent } from '@/composables/usePublicContent'
import logoIcon from '@/assets/images/logo-icon.jpg'
import type { EventCategory, InvitationCollection, PortfolioItem } from '@/types'

import HeroSection from '@/components/sections/HeroSection.vue'
import MarqueeSection from '@/components/sections/MarqueeSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import CollectionsSection from '@/components/sections/CollectionsSection.vue'
import PackagesSection from '@/components/sections/PackagesSection.vue'
import PortfolioSection from '@/components/sections/PortfolioSection.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue'
import CtaSection from '@/components/sections/CtaSection.vue'

import CollectionPreviewModal from '@/components/ui/CollectionPreviewModal.vue'
import PortfolioPreviewModal from '@/components/ui/PortfolioPreviewModal.vue'

gsap.registerPlugin(ScrollTrigger)

const emit = defineEmits<{
  openInquiry: [payload?: { category?: string; design?: string }]
}>()

const pageRef = ref<HTMLElement | null>(null)
const activeCategory = ref<EventCategory>('All')
const selectedCollection = ref<InvitationCollection | null>(null)
const selectedPortfolio = ref<PortfolioItem | null>(null)

const { prefersReducedMotion } = useReducedMotion()
const { collections, isLoaded, loadPublicContent } = usePublicContent()
let gsapCtx: gsap.Context | null = null

const handleExploreCategory = (category: EventCategory) => {
  activeCategory.value = category
  const el = document.getElementById('collections')
  if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion.value ? 'auto' : 'smooth' })
  }
}

const handleSelectCollectionForOrder = (item: InvitationCollection) => {
  selectedCollection.value = null
  emit('openInquiry', { category: item.category, design: item.title })
}

const handleStartFromPortfolio = (category: PortfolioItem['category']) => {
  selectedPortfolio.value = null
  emit('openInquiry', { category })
}

onMounted(async () => {
  await loadPublicContent()
  await nextTick()

  try {
    const reopenId = sessionStorage.getItem('svara_reopen_preview')
    if (reopenId) {
      sessionStorage.removeItem('svara_reopen_preview')
      const matched = collections.value.find((c) => c.id === reopenId)
      if (matched) {
        selectedCollection.value = matched
      }
    }
  } catch {
    // ignore storage errors
  }

  if (prefersReducedMotion.value || !pageRef.value) return

  gsapCtx = gsap.context(() => {
    // Hero entrance stagger
    gsap.from('.hero-stagger', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform',
    })

    // Section reveals on scroll
    gsap.utils.toArray<HTMLElement>('.gs-reveal').forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      })
    })

    // Cards reveal
    gsap.utils.toArray<HTMLElement>('.gs-card').forEach((card, idx) => {
      gsap.from(card, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        delay: (idx % 4) * 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
      })
    })
  }, pageRef.value)
})

onUnmounted(() => {
  gsapCtx?.revert()
  gsapCtx = null
})
</script>

<template>
  <div ref="pageRef">
    <!-- Loading Overlay while fetching live CMS data -->
    <Transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-400"
      leave-to-class="opacity-0"
    >
      <div
        v-if="!isLoaded"
        class="fixed inset-0 z-[90] bg-[#FFF8F0] flex flex-col items-center justify-center gap-4 px-6"
      >
        <div class="relative flex items-center justify-center">
          <div class="w-16 h-16 rounded-full border-[3px] border-[#F48FB1]/25 border-t-[#F48FB1] animate-spin" />
          <img
            :src="logoIcon"
            alt="SVARA BAHAGIA"
            class="w-10 h-10 rounded-full object-cover absolute shadow-xs"
          />
        </div>
        <div class="text-center space-y-1">
          <p class="font-serif text-lg font-bold text-[#392B38]">SVARA BAHAGIA</p>
          <p class="text-xs text-[#806B77] tracking-wide">Menyiapkan undangan spesialmu...</p>
        </div>
      </div>
    </Transition>

    <HeroSection @open-inquiry="emit('openInquiry')" />
    <MarqueeSection />
    <AboutSection />
    <ServicesSection @explore-category="handleExploreCategory" />
    <CollectionsSection
      v-model:active-category="activeCategory"
      @preview-collection="(item) => (selectedCollection = item)"
    />
    <PackagesSection />
    <PortfolioSection
      @preview-portfolio="(item) => (selectedPortfolio = item)"
    />
    <HowItWorksSection />
    <TestimonialsSection />
    <CtaSection @open-inquiry="emit('openInquiry')" />

    <CollectionPreviewModal
      :item="selectedCollection"
      @close="selectedCollection = null"
      @select-for-order="handleSelectCollectionForOrder"
    />

    <PortfolioPreviewModal
      :item="selectedPortfolio"
      @close="selectedPortfolio = null"
      @start-project="handleStartFromPortfolio"
    />
  </div>
</template>
