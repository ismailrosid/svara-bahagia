<script setup lang="ts">
import { onMounted } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { usePublicContent } from '@/composables/usePublicContent'
import type { EventCategory } from '@/types'
import {
  Heart,
  Sparkles,
  Cake,
  Crown,
  Baby,
  Wine,
  PartyPopper,
  ArrowUpRight,
} from 'lucide-vue-next'

const emit = defineEmits<{
  exploreCategory: [category: EventCategory]
}>()

const { services, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})

const iconMap: Record<string, any> = {
  Heart,
  Sparkles,
  Cake,
  Crown,
  Baby,
  Wine,
  PartyPopper,
}
</script>

<template>
  <section id="services" class="relative py-20 sm:py-28 bg-white/50">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="gs-reveal mb-14">
        <SectionHeader
          eyebrow="Layanan Kami"
          title="Untuk Setiap Momen yang Layak Dirayakan."
          subtitle="Dari pernikahan yang romantis hingga perayaan keluarga yang hangat, temukan undangan digital yang dirancang khusus untuk setiap momen bahagiamu."
          accent-color="#F48FB1"
        />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <article
          v-for="service in services"
          :key="service.id"
          class="gs-card group relative rounded-[24px] p-6 border border-[#392B38]/8 shadow-xs hover:shadow-studio transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
          :style="{ backgroundColor: service.bgTint }"
        >
          <div>
            <!-- Top Row: 3D-inspired pastel icon badge + tag -->
            <div class="flex items-center justify-between mb-5">
              <div
                class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                :style="{
                  background: `linear-gradient(135deg, ${service.accentColor}, #FFF8F0)`,
                }"
              >
                <component
                  :is="iconMap[service.iconName] || Sparkles"
                  class="w-6 h-6 text-[#392B38]"
                />
              </div>
              <span
                class="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/85 text-[#392B38] border border-[#392B38]/8"
              >
                {{ service.badge }}
              </span>
            </div>

            <h3 class="font-serif text-2xl font-bold text-[#392B38] mb-2">
              {{ service.title }}
            </h3>

            <p class="text-sm text-[#806B77] leading-relaxed mb-4">
              {{ service.description }}
            </p>

            <ul class="space-y-1.5 mb-6">
              <li
                v-for="hl in service.highlights"
                :key="hl"
                class="text-xs text-[#392B38]/80 flex items-center gap-2"
              >
                <span
                  class="w-1.5 h-1.5 rounded-full shrink-0"
                  :style="{ backgroundColor: service.accentColor }"
                />
                {{ hl }}
              </li>
            </ul>
          </div>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#392B38] group-hover:text-[#F48FB1] transition-colors cursor-pointer w-fit"
            @click="emit('exploreCategory', service.category)"
          >
            Lihat {{ service.title }}
            <ArrowUpRight class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
