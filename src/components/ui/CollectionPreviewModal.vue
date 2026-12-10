<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { InvitationCollection } from '@/types'
import PhoneMockup from './PhoneMockup.vue'
import { X, Check, Sparkles, ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-vue-next'

const props = defineProps<{
  item: InvitationCollection | null
}>()

const emit = defineEmits<{
  close: []
  selectForOrder: [item: InvitationCollection]
}>()

const sliderRef = ref<HTMLElement | null>(null)
const activeSlide = ref(0)

const previewImages = computed(() => {
  if (!props.item) return []
  const list = props.item.galleryUrls?.filter(Boolean) || []
  if (list.length > 0) return list
  return props.item.thumbnailUrl ? [props.item.thumbnailUrl] : []
})

watch(
  () => props.item?.id,
  () => {
    activeSlide.value = 0
    if (sliderRef.value) sliderRef.value.scrollLeft = 0
  }
)

function goToSlide(idx: number) {
  const count = previewImages.value.length
  if (count === 0) return
  const target = Math.max(0, Math.min(count - 1, idx))
  activeSlide.value = target
  const el = sliderRef.value
  if (el) {
    el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' })
  }
}

function handleSliderScroll() {
  const el = sliderRef.value
  if (!el || el.clientWidth === 0) return
  activeSlide.value = Math.round(el.scrollLeft / el.clientWidth)
}

function handleDemoLiveClick() {
  if (props.item?.id) {
    try {
      sessionStorage.setItem('svara_reopen_preview', props.item.id)
    } catch {
      // ignore storage errors
    }
  }
  emit('close')
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.item) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="item"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#392B38]/55 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="`${item.title} invitation preview`"
        @click.self="emit('close')"
      >
        <div
          class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[24px] sm:rounded-[28px] bg-[#FFF8F0] border border-[#F48FB1]/30 shadow-2xl p-5 sm:p-10"
        >
          <div class="sticky top-0 z-30 flex justify-end mb-2 sm:-mb-6 pointer-events-none">
            <button
              type="button"
              class="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-[#392B38]/10 shadow-md flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1] hover:text-white transition-colors cursor-pointer"
              aria-label="Close preview"
              @click="emit('close')"
            >
              <X class="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center pt-2">
            <!-- Left: Live Phone Mockup / Swipeable Captured Screenshots -->
            <div class="md:col-span-5 flex flex-col items-center">
              <div
                v-if="previewImages.length > 0"
                class="relative mx-auto rounded-[32px] p-2.5 bg-[#392B38] shadow-studio w-[225px] h-[430px] sm:w-[250px] sm:h-[480px]"
              >
                <!-- Speaker Notch -->
                <div
                  class="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#392B38] rounded-full z-20 flex items-center justify-center pointer-events-none"
                >
                  <span class="w-6 h-1 rounded-full bg-white/20" />
                </div>

                <!-- Swipeable Gallery Container -->
                <div
                  ref="sliderRef"
                  class="w-full h-full rounded-[24px] overflow-x-auto overflow-y-hidden flex snap-x snap-mandatory scroll-smooth touch-pan-x no-scrollbar bg-[#FFF8F0]"
                  @scroll.passive="handleSliderScroll"
                >
                  <div
                    v-for="(imgUrl, idx) in previewImages"
                    :key="`${item.id}-slide-${idx}`"
                    class="w-full h-full shrink-0 snap-center"
                  >
                    <img
                      :src="imgUrl"
                      :alt="`${item.title} preview ${idx + 1}`"
                      class="w-full h-full object-cover object-top block select-none"
                      draggable="false"
                    />
                  </div>
                </div>

                <!-- Prev / Next Arrows when > 1 image -->
                <template v-if="previewImages.length > 1">
                  <button
                    type="button"
                    aria-label="Slide sebelumnya"
                    class="absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white border border-[#392B38]/15 shadow-md flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1] hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                    :disabled="activeSlide === 0"
                    @click="goToSlide(activeSlide - 1)"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide berikutnya"
                    class="absolute -right-3.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white border border-[#392B38]/15 shadow-md flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1] hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                    :disabled="activeSlide >= previewImages.length - 1"
                    @click="goToSlide(activeSlide + 1)"
                  >
                    <ChevronRight class="w-4 h-4" />
                  </button>
                </template>
              </div>

              <!-- Pagination Dots & Counter -->
              <div
                v-if="previewImages.length > 1"
                class="mt-3 flex items-center justify-center gap-2"
              >
                <button
                  v-for="(_, idx) in previewImages"
                  :key="`dot-${idx}`"
                  type="button"
                  :aria-label="`Lihat gambar ${idx + 1}`"
                  class="h-2 rounded-full transition-all cursor-pointer"
                  :class="activeSlide === idx ? 'w-5 bg-[#392B38]' : 'w-2 bg-[#392B38]/25 hover:bg-[#F48FB1]'"
                  @click="goToSlide(idx)"
                />
                <span class="ml-1.5 text-[11px] font-semibold text-[#806B77]">
                  {{ activeSlide + 1 }} / {{ previewImages.length }}
                </span>
              </div>

              <PhoneMockup v-if="previewImages.length === 0" :item="item" />
            </div>

            <!-- Right: Details -->
            <div class="md:col-span-7 space-y-5">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F48FB1]/20 text-[#392B38]"
                >
                  {{ item.category }}
                </span>
                <span
                  v-if="item.badge"
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFE082]/60 text-[#392B38]"
                >
                  <Sparkles class="w-3 h-3" />
                  {{ item.badge }}
                </span>
              </div>

              <div>
                <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#392B38]">
                  {{ item.title }}
                </h3>
                <p class="text-sm font-medium text-[#806B77] mt-1">
                  {{ item.subtitle }} • {{ item.priceLabel }}
                </p>
              </div>

              <p class="text-[#392B38]/85 leading-relaxed">
                {{ item.description }}
              </p>

              <!-- Color Palette -->
              <div>
                <p class="text-xs font-semibold uppercase tracking-wider text-[#806B77] mb-2">
                  Palet Warna
                </p>
                <div class="flex items-center gap-2.5">
                  <span
                    v-for="(color, idx) in item.themePalette"
                    :key="idx"
                    class="w-7 h-7 rounded-full border border-[#392B38]/15 shadow-xs"
                    :style="{ backgroundColor: color }"
                    :title="color"
                  />
                </div>
              </div>

              <!-- Features -->
              <div>
                <p class="text-xs font-semibold uppercase tracking-wider text-[#806B77] mb-2.5">
                  Fitur Unggulan
                </p>
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <li
                    v-for="feat in item.features"
                    :key="feat"
                    class="flex items-center gap-2 text-sm text-[#392B38]"
                  >
                    <span
                      class="w-5 h-5 rounded-full bg-[#B8E0D2]/60 flex items-center justify-center shrink-0"
                    >
                      <Check class="w-3 h-3 text-[#392B38]" />
                    </span>
                    {{ feat }}
                  </li>
                </ul>
              </div>

              <div class="pt-3 flex flex-wrap gap-2.5 sm:gap-3">
                <button
                  type="button"
                  class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-[#F48FB1] text-[#392B38] text-xs sm:text-sm font-semibold whitespace-nowrap hover:bg-[#392B38] hover:text-white transition-all shadow-studio cursor-pointer"
                  @click="emit('selectForOrder', item)"
                >
                  <span>Gunakan Desain Ini</span>
                  <ArrowRight class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
                <router-link
                  v-if="item.previewRoute"
                  :to="item.previewRoute"
                  class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full border border-[#392B38]/20 text-[#392B38] text-xs sm:text-sm font-medium whitespace-nowrap hover:bg-white transition-colors"
                  @click="handleDemoLiveClick"
                >
                  <span>Demo Live</span>
                  <ExternalLink class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </router-link>
                <button
                  v-else
                  type="button"
                  class="px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full border border-[#392B38]/20 text-[#392B38] text-xs sm:text-sm font-medium whitespace-nowrap hover:bg-white transition-colors cursor-pointer"
                  @click="emit('close')"
                >
                  Lihat Koleksi Lain
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
