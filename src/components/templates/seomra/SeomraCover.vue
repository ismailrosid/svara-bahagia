<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-vue-next'

defineProps<{
  groomNickname: string
  brideNickname: string
  weddingDate: string
  guestName: string
  portraitUrl: string
}>()

const emit = defineEmits<{
  open: []
}>()

const coverRef = ref<HTMLElement | null>(null)
const isClosing = ref(false)

function handleOpen() {
  if (isClosing.value) return
  isClosing.value = true

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || !coverRef.value) {
    emit('open')
    return
  }

  gsap.to(coverRef.value, {
    opacity: 0,
    y: -16,
    duration: 0.45,
    ease: 'power2.inOut',
    onComplete: () => emit('open'),
  })
}
</script>

<template>
  <section
    ref="coverRef"
    class="relative h-[100dvh] w-full overflow-hidden bg-[#171717] text-[#F8F7F3] flex items-center justify-center px-5 py-6 sm:px-8"
  >
    <!-- Minimalist Architectural Grid Lines -->
    <div
      class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#DED7CC]/18"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-8 w-px bg-[#DED7CC]/25 hidden sm:block"
      aria-hidden="true"
    />

    <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-4 sm:space-y-5">
      <!-- Top Editorial Metadata -->
      <div class="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#A99B8B] border-b border-[#DED7CC]/20 pb-2.5">
        <span>No. 13 • Seomra</span>
        <span>{{ weddingDate }}</span>
      </div>

      <!-- Sharp Architectural Couple Portrait -->
      <div class="w-40 h-52 sm:w-52 sm:h-64 p-1.5 border border-[#DED7CC]/35 bg-[#292929]">
        <img
          :src="portraitUrl"
          :alt="`${brideNickname} & ${groomNickname}`"
          class="w-full h-full object-cover"
        />
      </div>

      <!-- Oversized Editorial Couple Names -->
      <div class="space-y-1">
        <p class="text-[10px] uppercase tracking-[0.3em] text-[#A99B8B]">
          The Wedding Of
        </p>
        <h1 class="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8F7F3]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#A99B8B]">&amp;</span>
          {{ groomNickname }}
        </h1>
      </div>

      <!-- Dynamic Guest Name -->
      <div class="w-full max-w-xs border-y border-[#DED7CC]/20 py-2.5">
        <p class="text-[10px] uppercase tracking-[0.24em] text-[#A99B8B]">
          Kepada Yth.
        </p>
        <p class="font-serif text-base sm:text-lg text-[#F8F7F3] mt-0.5 truncate">
          {{ guestName }}
        </p>
      </div>

      <!-- Minimalist Open Button -->
      <button
        type="button"
        class="group inline-flex items-center gap-3 px-7 py-3 bg-[#F8F7F3] text-[#171717] text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#DED7CC] transition-colors cursor-pointer"
        @click="handleOpen"
      >
        <span>Buka Undangan</span>
        <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
</template>
