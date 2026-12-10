<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { InvitationCollection } from '@/types'
import PhoneMockup from './PhoneMockup.vue'
import { X, Check, Sparkles, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{
  item: InvitationCollection | null
}>()

const emit = defineEmits<{
  close: []
  selectForOrder: [item: InvitationCollection]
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
        :aria-label="`${item.title} invitation preview`"
        @click.self="emit('close')"
      >
        <div
          class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FFF8F0] border border-[#F48FB1]/30 shadow-2xl p-6 sm:p-10"
        >
          <button
            type="button"
            class="absolute top-5 right-5 w-10 h-10 rounded-full bg-white border border-[#392B38]/10 flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1] hover:text-white transition-colors cursor-pointer"
            aria-label="Close preview"
            @click="emit('close')"
          >
            <X class="w-5 h-5" />
          </button>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <!-- Left: Live Phone Mockup -->
            <div class="md:col-span-5 flex justify-center">
              <PhoneMockup :item="item" />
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

              <div class="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F48FB1] text-[#392B38] font-semibold hover:bg-[#392B38] hover:text-white transition-all shadow-studio cursor-pointer"
                  @click="emit('selectForOrder', item)"
                >
                  Gunakan Desain Ini
                  <ArrowRight class="w-4 h-4" />
                </button>
                <button
                  type="button"
                  class="px-6 py-3.5 rounded-full border border-[#392B38]/20 text-[#392B38] font-medium hover:bg-white transition-colors cursor-pointer"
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
