<script setup lang="ts">
import CtaGiftScene3D from '@/components/ui/CtaGiftScene3D.vue'
import { Sparkles, ArrowRight } from 'lucide-vue-next'

const emit = defineEmits<{
  openInquiry: []
}>()
</script>

<template>
  <section id="contact" class="relative py-20 sm:py-28 overflow-hidden">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div
        class="gs-reveal relative rounded-[36px] overflow-hidden border border-[#F48FB1]/35 shadow-studio p-8 sm:p-12 lg:p-16"
        style="
          background: linear-gradient(135deg, #FFF0F5 0%, #FFF8F0 45%, #F6F3FE 100%);
        "
      >
        <!-- Decorative pastel blobs -->
        <div
          class="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#FFE082]/40 blur-3xl pointer-events-none"
        />
        <div
          class="absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-[#B8E0D2]/45 blur-3xl pointer-events-none"
        />

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <!-- Left: Headline & CTA -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div
              class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#F48FB1]/40 text-xs font-semibold uppercase tracking-widest text-[#392B38]"
            >
              <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
              Siap Merayakan Momenmu?
            </div>

            <h2
              class="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#392B38] leading-[1.1] tracking-tight"
            >
              Sudah Siap Merayakan Momen Spesialmu?
            </h2>

            <p class="text-base sm:text-lg text-[#806B77] max-w-xl mx-auto lg:mx-0">
              Yuk, buat undangan digital yang istimewa bersama SVARA BAHAGIA.
            </p>

            <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                class="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#392B38] text-[#FFF8F0] text-base font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-all duration-300 shadow-studio hover:shadow-studio-hover cursor-pointer"
                @click="emit('openInquiry')"
              >
                Mulai Buat Undangan
                <ArrowRight class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Right: 3D Gift Box & Floating Confetti -->
          <div class="lg:col-span-5">
            <CtaGiftScene3D />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
