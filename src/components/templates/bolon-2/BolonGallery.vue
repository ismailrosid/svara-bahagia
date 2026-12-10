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
  <section id="bolon-gallery" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F2EAD9]">
    <div class="max-w-5xl mx-auto space-y-12">
      <div class="bolon-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
          Galeri Foto
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Potret Kebersamaan
        </h2>
        <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-5">
        <button
          v-for="(item, idx) in items"
          :key="item.id"
          type="button"
          :class="[
            'bolon-reveal group relative rounded-2xl overflow-hidden border-[3px] border-[#1C1917] shadow-sm bg-[#FAF6EE] cursor-pointer focus:outline-none',
            idx === 0
              ? 'col-span-2 md:col-span-5 aspect-[4/5]'
              : idx === 1
                ? 'col-span-2 md:col-span-7 aspect-[16/10]'
                : 'col-span-1 md:col-span-3 aspect-square',
          ]"
          @click="openLightbox(idx)"
        >
          <img
            :src="item.photo_url"
            :alt="item.title"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-[#1C1917]/0 group-hover:bg-[#1C1917]/30 transition-colors flex items-center justify-center">
            <span class="w-10 h-10 rounded-full bg-[#FAF6EE]/95 text-[#1C1917] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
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
          class="fixed inset-0 z-50 bg-[#1C1917]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <button
            type="button"
            class="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FAF6EE] text-[#1C1917] flex items-center justify-center cursor-pointer"
            aria-label="Tutup galeri"
            @click="closeLightbox"
          >
            <X class="w-5 h-5" />
          </button>

          <button
            type="button"
            class="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-[#FAF6EE]/90 text-[#1C1917] flex items-center justify-center cursor-pointer"
            aria-label="Foto sebelumnya"
            @click="prevPhoto"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <div class="max-w-xl w-full text-center space-y-3">
            <img
              :src="items[activeIndex].photo_url"
              :alt="items[activeIndex].title"
              class="max-h-[75vh] mx-auto rounded-xl border-4 border-[#C49A45]/70 shadow-2xl object-contain"
            />
            <p class="font-serif text-lg text-[#FAF6EE]">{{ items[activeIndex].title }}</p>
            <p class="text-xs text-[#FAF6EE]/80">{{ items[activeIndex].caption }}</p>
          </div>

          <button
            type="button"
            class="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-[#FAF6EE]/90 text-[#1C1917] flex items-center justify-center cursor-pointer"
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
