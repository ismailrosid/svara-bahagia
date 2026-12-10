<script setup lang="ts">
import { onMounted } from 'vue'
import HeroScene3D from '@/components/ui/HeroScene3D.vue'
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-vue-next'
import { usePublicContent } from '@/composables/usePublicContent'

const emit = defineEmits<{
  openInquiry: []
}>()

const { homepage, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})
</script>

<template>
  <section
    id="home"
    class="relative min-h-svh pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-8 overflow-hidden flex items-center"
  >
    <!-- Soft Pastel Gradient & Organic Background Shapes -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="
        background: radial-gradient(circle at 18% 25%, rgba(244, 143, 177, 0.22) 0%, transparent 45%),
          radial-gradient(circle at 82% 30%, rgba(199, 185, 245, 0.28) 0%, transparent 48%),
          radial-gradient(circle at 65% 80%, rgba(255, 224, 130, 0.25) 0%, transparent 42%),
          #FFF8F0;
      "
    />

    <!-- Organic Floating Blobs -->
    <div
      class="hidden md:block absolute top-28 right-[12%] w-72 h-72 rounded-full bg-[#B8E0D2]/30 blur-3xl pointer-events-none animate-float-slow"
    />
    <div
      class="hidden md:block absolute bottom-12 left-[6%] w-64 h-64 rounded-full bg-[#FFAB91]/25 blur-3xl pointer-events-none animate-float-gentle"
    />

    <div class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <!-- Left: Editorial Headline & CTAs -->
        <div class="lg:col-span-6 min-h-[calc(100svh-6.5rem)] lg:min-h-0 flex flex-col justify-center items-center lg:block space-y-4 sm:space-y-6 text-center lg:text-left">
          <div
            class="hero-stagger inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/85 border border-[#F48FB1]/40 shadow-xs text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#392B38]"
          >
            <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
            {{ homepage.hero_eyebrow }}
          </div>

          <h1
            class="hero-stagger font-serif text-[32px] sm:text-5xl lg:text-6xl xl:text-[60px] font-bold text-[#392B38] leading-[1.1] sm:leading-[1.08] tracking-tight"
          >
            {{ homepage.hero_headline }}
            <span class="relative inline-block text-[#392B38]">
              <span class="relative z-10 italic font-semibold">{{ homepage.hero_highlight }}</span>
              <span
                class="absolute bottom-1 left-0 right-0 h-3.5 bg-[#FFE082]/75 -z-0 rounded-full"
              />
            </span>
          </h1>

          <p
            class="hero-stagger text-sm sm:text-lg text-[#806B77] max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            {{ homepage.hero_description }}
          </p>

          <div
            class="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2"
          >
            <a
              :href="homepage.hero_primary_cta_url || '#collections'"
              class="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-4 rounded-full bg-[#392B38] text-[#FFF8F0] text-sm sm:text-base font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-all duration-300 shadow-studio hover:shadow-studio-hover"
            >
              {{ homepage.hero_primary_cta_label }}
              <ArrowRight class="w-4 h-4" />
            </a>

            <button
              type="button"
              class="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-4 rounded-full bg-white/90 border border-[#392B38]/15 text-[#392B38] text-sm sm:text-base font-semibold hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-all duration-300 shadow-xs cursor-pointer"
              @click="emit('openInquiry')"
            >
              <MessageCircle class="w-4 h-4 text-[#F48FB1]" />
              {{ homepage.hero_secondary_cta_label }}
            </button>
          </div>

          <!-- Studio Highlights -->
          <div
            class="hero-stagger pt-2 sm:pt-4 pb-3 sm:pb-0 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2.5 sm:gap-6 text-xs sm:text-sm text-[#806B77]"
          >
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#F48FB1]" />
              <span>7+ Kategori Perayaan</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#B8E0D2]" />
              <span>RSVP Interaktif &amp; Peta Lokasi</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#FFE082]" />
              <span>Bagikan Undangan via WhatsApp</span>
            </div>
          </div>
        </div>

        <!-- Right: 3D Celebration Composition -->
        <div class="lg:col-span-6 relative">
          <div
            class="relative rounded-[32px] bg-gradient-to-br from-white/55 via-[#FFF8F0]/40 to-[#C7B9F5]/20 border border-white/80 shadow-studio p-2 sm:p-4"
          >
            <HeroScene3D />

            <!-- Floating Editorial Tagline Pill -->
            <div
              class="hidden sm:flex items-center gap-2.5 absolute bottom-6 left-6 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#F48FB1]/30 shadow-studio animate-float-gentle"
            >
              <span class="w-3 h-3 rounded-full bg-[#F48FB1]" />
              <span class="text-xs font-semibold text-[#392B38]">
                Every Celebration Deserves to Be Special
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
