<script setup lang="ts">
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { PROCESS_STEPS } from '@/data/mockData'
import { Palette, FileText, Wand2, CheckCircle2, Send } from 'lucide-vue-next'

const iconMap: Record<string, any> = {
  Palette,
  FileText,
  Wand2,
  CheckCircle2,
  Send,
}
</script>

<template>
  <section id="how-it-works" class="relative py-20 sm:py-28 overflow-hidden">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="gs-reveal mb-16">
        <SectionHeader
          eyebrow="Cara Pemesanan"
          title="Langkah Mudah Membuat Undanganmu."
          subtitle="Lima langkah praktis dari memilih desain favorit hingga membagikan undangan spesialmu ke seluruh tamu."
          accent-color="#FFE082"
        />
      </div>

      <!-- Editorial Timeline Grid -->
      <div class="relative">
        <!-- Connecting line on desktop -->
        <div
          class="hidden lg:block absolute top-14 left-12 right-12 h-0.5 bg-gradient-to-r from-[#F48FB1] via-[#FFE082] to-[#B8E0D2] opacity-55"
        />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <article
            v-for="step in PROCESS_STEPS"
            :key="step.number"
            class="gs-card relative rounded-[24px] bg-white p-6 border border-[#392B38]/8 shadow-xs hover:shadow-studio transition-all duration-300 flex flex-col"
          >
            <div class="flex items-center justify-between mb-5">
              <span
                class="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs"
                :style="{ backgroundColor: `${step.accentColor}45` }"
              >
                <component
                  :is="iconMap[step.iconName]"
                  class="w-5 h-5 text-[#392B38]"
                />
              </span>
              <span
                class="font-serif text-3xl font-bold text-[#392B38]/20"
              >
                {{ step.number }}
              </span>
            </div>

            <h3 class="font-serif text-xl font-bold text-[#392B38] mb-2">
              {{ step.title }}
            </h3>

            <p class="text-sm text-[#806B77] leading-relaxed">
              {{ step.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
