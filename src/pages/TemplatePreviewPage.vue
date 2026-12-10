<script setup lang="ts">
import { computed, onMounted, onUnmounted, provide } from 'vue'
import { useRoute } from 'vue-router'
import { getPreviewSampleData, resolveTemplateEntry } from '@/registry/templateRegistry'

const route = useRoute()

const slug = computed(() => String(route.params.slug || 'mulyo'))
const registryKey = computed(() => String(route.query.registry || slug.value))
const isScreenshotMode = computed(() => route.query.screenshot === '1')
const isEmbedMode = computed(() => route.query.embed === '1')

const entry = computed(() => resolveTemplateEntry(registryKey.value) || resolveTemplateEntry(slug.value))
const sampleFixture = computed(() => getPreviewSampleData(entry.value?.category || 'Wedding'))

// Provide preview context so child templates know this is an internal non-transactional preview
provide('svaraPreviewContext', {
  isPreviewMode: true,
  isScreenshotMode: isScreenshotMode.value,
  fixture: sampleFixture,
})

onMounted(() => {
  if (isEmbedMode.value || isScreenshotMode.value) {
    document.documentElement.classList.add('svara-hide-scrollbar')
  }
})

onUnmounted(() => {
  document.documentElement.classList.remove('svara-hide-scrollbar')
})
</script>

<template>
  <div :class="{ 'svara-screenshot-capture': isScreenshotMode }" class="min-h-screen relative">
    <!-- Subtle Preview Badge (hidden in emulator embed & screenshot capture) -->
    <div
      v-if="!isScreenshotMode && !isEmbedMode && entry"
      class="fixed top-3 left-3 z-[90] px-3 py-1.5 rounded-full bg-[#322633]/85 text-[#FFF9F2] text-[11px] font-semibold backdrop-blur-xs shadow-md pointer-events-none"
    >
      Preview Mode • {{ entry.label }} ({{ sampleFixture.primaryNames }})
    </div>

    <component :is="entry.component" v-if="entry" />

    <div
      v-else
      class="min-h-screen bg-[#FFF9F2] flex flex-col items-center justify-center p-6 text-center space-y-2"
    >
      <p class="font-serif text-2xl font-bold text-[#322633]">Template Registry Tidak Ditemukan</p>
      <p class="text-sm text-[#827A7C]">
        Key <code class="px-2 py-0.5 rounded bg-white border border-[#EEE5E1]">{{ registryKey }}</code> belum terdaftar pada developer template registry.
      </p>
    </div>
  </div>
</template>

<style>
html.svara-hide-scrollbar,
html.svara-hide-scrollbar body {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

html.svara-hide-scrollbar::-webkit-scrollbar,
html.svara-hide-scrollbar body::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.svara-screenshot-capture *,
.svara-screenshot-capture *::before,
.svara-screenshot-capture *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
</style>
