<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { EVENT_CATEGORIES, CATEGORY_LABELS } from '@/data/mockData'
import { usePublicContent } from '@/composables/usePublicContent'
import type { EventCategory, PortfolioItem } from '@/types'
import { ArrowUpRight, Sparkles } from 'lucide-vue-next'

const emit = defineEmits<{
  previewPortfolio: [item: PortfolioItem]
}>()

const { portfolios, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})

const activeFilter = ref<EventCategory>('All')

const portfolioCategories = computed(() =>
  EVENT_CATEGORIES.filter((c) => c !== 'Special Events')
)

const filteredItems = computed(() => {
  if (activeFilter.value === 'All') return portfolios.value
  return portfolios.value.filter((p) => p.category === activeFilter.value)
})
</script>

<template>
  <section id="portfolio" class="relative py-20 sm:py-28 bg-white/60">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 gs-reveal">
        <SectionHeader
          eyebrow="Portfolio"
          title="Karya Kreatif untuk Momen Spesial."
          align="left"
          accent-color="#B8E0D2"
        />

        <!-- Filter Pills -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in portfolioCategories"
            :key="cat"
            type="button"
            :class="[
              'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
              activeFilter === cat
                ? 'bg-[#392B38] text-[#FFF8F0] border-[#392B38]'
                : 'bg-[#FFF8F0] text-[#392B38] border-[#392B38]/12 hover:border-[#F48FB1]',
            ]"
            @click="activeFilter = cat"
          >
            {{ CATEGORY_LABELS[cat] }}
          </button>
        </div>
      </div>

      <!-- Asymmetric Editorial Grid -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px] sm:auto-rows-[300px]">
        <article
          v-for="(item, index) in filteredItems"
          :key="item.id"
          :class="[
            'group relative rounded-[26px] overflow-hidden border border-[#392B38]/8 shadow-xs hover:shadow-studio-hover transition-all duration-400 cursor-pointer flex flex-col justify-between p-6 sm:p-7',
            index % 4 === 0
              ? 'md:col-span-5 md:row-span-2'
              : index % 4 === 1
                ? 'md:col-span-7 md:row-span-1'
                : index % 4 === 2
                  ? 'md:col-span-4 md:row-span-1'
                  : 'md:col-span-3 md:row-span-1',
          ]"
          :style="{
            background: `linear-gradient(145deg, ${item.palette[0]}45 0%, ${item.palette[1]} 55%, ${item.palette[2]}45 100%)`,
          }"
          @click="emit('previewPortfolio', item)"
        >
          <!-- Decorative editorial circle -->
          <div
            class="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-45 blur-xl transition-transform duration-500 group-hover:scale-125 pointer-events-none"
            :style="{ backgroundColor: item.accentColor }"
          />

          <div class="relative z-10 flex items-center justify-between">
            <span
              class="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/85 text-[#392B38]"
            >
              {{ item.category }}
            </span>

            <span
              class="w-9 h-9 rounded-full bg-white/85 flex items-center justify-center text-[#392B38] group-hover:bg-[#392B38] group-hover:text-white transition-colors"
            >
              <ArrowUpRight class="w-4 h-4" />
            </span>
          </div>

          <!-- Centerpiece Editorial Typography Preview -->
          <div class="relative z-10 my-auto py-3">
            <div class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#806B77] mb-1">
              <Sparkles class="w-3 h-3 text-[#F48FB1]" />
              <span>{{ item.client }} • {{ item.year }}</span>
            </div>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#392B38] leading-snug">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#392B38]/80 mt-2 line-clamp-2">
              {{ item.tagline }}
            </p>
          </div>

          <div class="relative z-10 flex flex-wrap gap-1.5">
            <span
              v-for="del in item.deliverables.slice(0, 2)"
              :key="del"
              class="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/75 text-[#392B38]"
            >
              {{ del }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
