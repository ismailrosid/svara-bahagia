<script setup lang="ts">
import { ref } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import type { GalleryItem } from '@/types/invitation'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'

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
</script>

<template>
  <section id="bloom-gallery" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6F0] text-[#272223]">
    <div class="max-w-5xl mx-auto space-y-12">
      <div class="text-center space-y-3 bloom-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
          Galeri Momen
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#272223]">
          Potret yang Tersimpan Rapi
        </h2>
        <div
          class="flex justify-center text-[#C98C96]"
          v-html="LETTERS_BLOOM_ASSETS.letterFlourish"
        />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
        <button
          v-for="(photo, index) in photos"
          :key="photo.id"
          type="button"
          class="bloom-reveal group relative overflow-hidden rounded-2xl border border-[#C98C96]/35 bg-[#F4ECE3] focus:outline-none cursor-pointer"
          :class="index === 0 || index === 3 ? 'aspect-[4/5]' : 'aspect-square'"
          @click="openLightbox(index)"
        >
          <img
            :src="photo.photo_url"
            :alt="photo.caption"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#5E232B]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left"
          >
            <p class="text-xs sm:text-sm font-medium text-[#FAF6F0]">
              {{ photo.caption }}
            </p>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="activeIndex !== null && photos[activeIndex]"
        class="fixed inset-0 z-50 bg-[#272223]/92 backdrop-blur-md flex items-center justify-center p-4"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          class="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FAF6F0]/15 text-[#FAF6F0] hover:bg-[#FAF6F0]/25 flex items-center justify-center cursor-pointer"
          aria-label="Tutup galeri"
          @click="closeLightbox"
        >
          <X class="w-5 h-5" />
        </button>

        <button
          type="button"
          class="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-[#FAF6F0]/15 text-[#FAF6F0] hover:bg-[#FAF6F0]/25 flex items-center justify-center cursor-pointer"
          aria-label="Foto sebelumnya"
          @click="prevPhoto"
        >
          <ChevronLeft class="w-5 h-5" />
        </button>

        <div class="max-w-3xl w-full text-center space-y-3">
          <img
            :src="photos[activeIndex].photo_url"
            :alt="photos[activeIndex].caption"
            class="max-h-[76vh] mx-auto rounded-2xl object-contain shadow-2xl"
          />
          <p class="text-sm text-[#FAF6F0]/90 font-medium">
            {{ photos[activeIndex].caption }}
          </p>
        </div>

        <button
          type="button"
          class="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-[#FAF6F0]/15 text-[#FAF6F0] hover:bg-[#FAF6F0]/25 flex items-center justify-center cursor-pointer"
          aria-label="Foto berikutnya"
          @click="nextPhoto"
        >
          <ChevronRight class="w-5 h-5" />
        </button>
      </div>
    </Teleport>
  </section>
</template>
