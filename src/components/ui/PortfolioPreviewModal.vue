<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { PortfolioItem } from '@/types'
import { X, Sparkles, CheckCircle2 } from 'lucide-vue-next'

const props = defineProps<{
  item: PortfolioItem | null
}>()

const emit = defineEmits<{
  close: []
  startProject: [category: PortfolioItem['category']]
}>()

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
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#392B38]/55 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="item.title"
        @click.self="emit('close')"
      >
        <div
          class="relative w-full max-w-2xl rounded-[28px] bg-[#FFF8F0] border border-[#F48FB1]/30 shadow-2xl overflow-hidden"
        >
          <!-- Visual Header Banner -->
          <div
            class="relative h-48 sm:h-56 p-6 sm:p-8 flex flex-col justify-end"
            :style="{
              background: `linear-gradient(135deg, ${item.palette[0]}55 0%, ${item.palette[1]} 65%, ${item.palette[2]}55 100%)`,
            }"
          >
            <button
              type="button"
              class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#392B38] hover:bg-[#392B38] hover:text-white transition-colors cursor-pointer"
              aria-label="Close portfolio modal"
              @click="emit('close')"
            >
              <X class="w-5 h-5" />
            </button>

            <div class="flex items-center gap-2 mb-2">
              <span
                class="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/85 text-[#392B38]"
              >
                {{ item.category }}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-medium bg-white/70 text-[#392B38]">
                {{ item.year }}
              </span>
            </div>

            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38]">
              {{ item.title }}
            </h3>
          </div>

          <!-- Content -->
          <div class="p-6 sm:p-8 space-y-5">
            <p class="text-base text-[#392B38]/90 leading-relaxed">
              {{ item.story }}
            </p>

            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-[#806B77] mb-2.5">
                Fitur yang Dibuat
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="del in item.deliverables"
                  :key="del"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#392B38]/10 text-[#392B38]"
                >
                  <CheckCircle2 class="w-3.5 h-3.5 text-[#F48FB1]" />
                  {{ del }}
                </span>
              </div>
            </div>

            <div class="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#392B38]/10">
              <div class="flex items-center gap-2">
                <span class="text-xs text-[#806B77] font-medium">Palet:</span>
                <span
                  v-for="c in item.palette"
                  :key="c"
                  class="w-5 h-5 rounded-full border border-[#392B38]/15"
                  :style="{ backgroundColor: c }"
                />
              </div>

              <button
                type="button"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#392B38] text-white text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors cursor-pointer"
                @click="emit('startProject', item.category)"
              >
                <Sparkles class="w-4 h-4" />
                Pesan Gaya Serupa
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
