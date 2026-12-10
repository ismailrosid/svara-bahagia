<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { GalleryItem } from '@/types/invitation'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-vue-next'

const props = defineProps<{
  items: GalleryItem[]
}>()

const activeIndex = ref<number | null>(null)

const openLightbox = (index: number) => {
  activeIndex.value = index
}

const closeLightbox = () => {
  activeIndex.value = null
}

const prevPhoto = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + props.items.length) % props.items.length
}

const nextPhoto = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.items.length
}

const handleKey = (e: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevPhoto()
  if (e.key === 'ArrowRight') nextPhoto()
}

onMounted(() => window.addEventListener('keydown', handleKey))
onUnmounted(() => window.removeEventListener('keydown', handleKey))
</script>

<template>
  <section id="tr-gallery" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#F6EFE8]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="tr-reveal text-center space-y-3">
        <p class="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#869482]">
          Galeri Editorial
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#342622]">
          Captured Moments
        </h2>
        <div class="w-14 h-px bg-[#C9969D] mx-auto" />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
        <button
          v-for="(item, idx) in items"
          :key="item.id"
          type="button"
          :class="[
            'tr-reveal group relative rounded-[22px] overflow-hidden border-4 border-white shadow-xs bg-[#FBF8F4] cursor-pointer focus:outline-none',
            item.aspect === 'portrait' ? 'row-span-2 aspect-[3/4]' : 'aspect-square',
          ]"
          @click="openLightbox(idx)"
        >
          <img
            :src="item.photo_url"
            :alt="item.title"
            class="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-[#342622]/0 group-hover:bg-[#342622]/25 transition-colors flex items-center justify-center">
            <span class="w-10 h-10 rounded-full bg-[#FBF8F4]/90 text-[#342622] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn class="w-4 h-4" />
            </span>
          </div>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="activeIndex !== null && items[activeIndex]"
          class="fixed inset-0 z-50 bg-[#342622]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <button
            type="button"
            class="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FBF8F4] text-[#342622] flex items-center justify-center cursor-pointer"
            aria-label="Tutup galeri"
            @click="closeLightbox"
          >
            <X class="w-5 h-5" />
          </button>

          <button
            type="button"
            class="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-[#FBF8F4]/90 text-[#342622] flex items-center justify-center cursor-pointer"
            aria-label="Foto sebelumnya"
            @click="prevPhoto"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <div class="max-w-xl w-full text-center space-y-3">
            <img
              :src="items[activeIndex].photo_url"
              :alt="items[activeIndex].title"
              class="max-h-[75vh] mx-auto rounded-2xl border-4 border-white shadow-2xl object-contain"
            />
            <p class="font-serif text-lg text-[#FBF8F4]">{{ items[activeIndex].title }}</p>
            <p class="text-xs text-[#FBF8F4]/80">{{ items[activeIndex].caption }}</p>
          </div>

          <button
            type="button"
            class="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-[#FBF8F4]/90 text-[#342622] flex items-center justify-center cursor-pointer"
            aria-label="Foto berikutnya"
            @click="nextPhoto"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
