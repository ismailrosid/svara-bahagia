<script setup lang="ts">
import { ref } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import type { GalleryItem } from '@/types/invitation'

const props = defineProps<{
  photos: GalleryItem[]
}>()

const activeIndex = ref<number | null>(null)

function openLightbox(idx: number) {
  activeIndex.value = idx
}

function closeLightbox() {
  activeIndex.value = null
}

function prevPhoto() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + props.photos.length) % props.photos.length
}

function nextPhoto() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.photos.length
}

function spanClass(index: number) {
  if (index === 0 || index === 5) return 'md:col-span-2 aspect-[16/10]'
  if (index === 3) return 'aspect-[4/5]'
  return 'aspect-square'
}
</script>

<template>
  <section id="seomra-gallery" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F7F3] text-[#171717]">
    <div class="max-w-6xl mx-auto space-y-12">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DED7CC] pb-6 seomra-reveal">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#75685D]">
            06 • Galeri Foto
          </p>
          <h2 class="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] mt-1">
            Ruang Kenangan Editorial
          </h2>
        </div>
        <p class="text-xs uppercase tracking-[0.24em] text-[#A99B8B]">
          Klik foto untuk memperbesar
        </p>
      </div>

      <!-- Asymmetric Editorial Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <button
          v-for="(photo, index) in photos"
          :key="photo.id"
          type="button"
          class="seomra-reveal group relative overflow-hidden border border-[#DED7CC] bg-[#F1EEE7] p-1.5 focus:outline-none cursor-pointer"
          :class="spanClass(index)"
          @click="openLightbox(index)"
        >
          <div class="w-full h-full overflow-hidden relative">
            <img
              :src="photo.photo_url"
              :alt="photo.caption"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left"
            >
              <p class="text-xs sm:text-sm font-medium text-[#F8F7F3]">
                {{ photo.caption }}
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="activeIndex !== null && photos[activeIndex]"
        class="fixed inset-0 z-50 bg-[#171717]/94 backdrop-blur-md flex items-center justify-center p-4"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          class="absolute top-5 right-5 w-10 h-10 border border-[#DED7CC]/30 text-[#F8F7F3] hover:bg-[#F8F7F3]/15 flex items-center justify-center cursor-pointer"
          aria-label="Tutup galeri"
          @click="closeLightbox"
        >
          <X class="w-5 h-5" />
        </button>

        <button
          type="button"
          class="absolute left-3 sm:left-6 w-10 h-10 border border-[#DED7CC]/30 text-[#F8F7F3] hover:bg-[#F8F7F3]/15 flex items-center justify-center cursor-pointer"
          aria-label="Foto sebelumnya"
          @click="prevPhoto"
        >
          <ChevronLeft class="w-5 h-5" />
        </button>

        <div class="max-w-3xl w-full text-center space-y-3">
          <img
            :src="photos[activeIndex].photo_url"
            :alt="photos[activeIndex].caption"
            class="max-h-[76vh] mx-auto object-contain shadow-2xl"
          />
          <p class="text-sm text-[#F8F7F3]/90 font-medium">
            {{ photos[activeIndex].caption }}
          </p>
        </div>

        <button
          type="button"
          class="absolute right-3 sm:right-6 w-10 h-10 border border-[#DED7CC]/30 text-[#F8F7F3] hover:bg-[#F8F7F3]/15 flex items-center justify-center cursor-pointer"
          aria-label="Foto berikutnya"
          @click="nextPhoto"
        >
          <ChevronRight class="w-5 h-5" />
        </button>
      </div>
    </Teleport>
  </section>
</template>
