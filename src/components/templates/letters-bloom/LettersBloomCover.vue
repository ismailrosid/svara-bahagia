<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { MailOpen, Heart } from 'lucide-vue-next'
import LettersBloomEnvironment from './LettersBloomEnvironment.vue'
import { LETTERS_BLOOM_ASSETS } from '@/design-system/templates/letters-bloom/lettersBloom.assets'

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

const isOpening = ref(false)
const letterCardRef = ref<HTMLElement | null>(null)
const sealRef = ref<HTMLElement | null>(null)

function triggerOpenLetter() {
  if (isOpening.value) return
  isOpening.value = true

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || !letterCardRef.value) {
    emit('open')
    return
  }

  const tl = gsap.timeline({
    onComplete: () => emit('open'),
  })

  if (sealRef.value) {
    tl.to(sealRef.value, { scale: 1.18, opacity: 0, duration: 0.28, ease: 'power2.out' })
  }
  tl.to(
    letterCardRef.value,
    { y: -18, opacity: 0, scale: 1.03, duration: 0.42, ease: 'power3.inOut' },
    '-=0.1'
  )
}
</script>

<template>
  <section
    class="relative h-[100dvh] w-full overflow-hidden bg-[#FAF6F0] text-[#272223] flex items-center justify-center px-4 py-6 sm:px-6"
  >
    <LettersBloomEnvironment mode="ivory" />

    <!-- Stationery Frame -->
    <div
      class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] sm:rounded-[32px] border border-[#C98C96]/35"
    />

    <!-- Interactive Envelope & Letter Card -->
    <div
      ref="letterCardRef"
      class="relative z-10 w-full max-w-md mx-auto rounded-[28px] bg-[#FAF6F0]/95 backdrop-blur-md border border-[#C98C96]/40 p-5 sm:p-8 shadow-[0_28px_65px_-20px_rgba(94,35,43,0.22)] flex flex-col items-center text-center space-y-3 sm:space-y-4"
    >
      <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#5E232B]">
        A Love Letter • The Wedding Of
      </p>

      <!-- Couple Portrait -->
      <div
        class="relative w-32 h-40 sm:w-40 sm:h-48 rounded-2xl p-1.5 bg-gradient-to-b from-[#F3D5DE] via-[#FAF6F0] to-[#C98C96]/45 shadow-md"
      >
        <div class="w-full h-full rounded-xl overflow-hidden bg-[#F4ECE3]">
          <img
            :src="portraitUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
        </div>
        <!-- Interactive Wax Seal Badge -->
        <button
          ref="sealRef"
          type="button"
          class="absolute -bottom-3 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#5E232B] text-[#FAF6F0] border-2 border-[#FAF6F0] shadow-md flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          aria-label="Buka segel surat undangan"
          @click="triggerOpenLetter"
        >
          <Heart class="w-4 h-4 fill-[#F3D5DE] text-[#F3D5DE]" />
        </button>
      </div>

      <!-- Flourish -->
      <div class="pt-1 text-[#C98C96]" v-html="LETTERS_BLOOM_ASSETS.letterFlourish" />

      <!-- Couple Names -->
      <div class="space-y-0.5">
        <h1 class="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#272223]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#5E232B]">&amp;</span>
          {{ groomNickname }}
        </h1>
        <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#7A6B69]">
          {{ weddingDate }}
        </p>
      </div>

      <!-- Recipient Box -->
      <div
        class="w-full rounded-2xl bg-[#F4ECE3]/85 border border-[#C98C96]/30 px-4 py-2.5"
      >
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#7A6B69]">
          Surat Undangan Untuk
        </p>
        <p class="font-serif text-base sm:text-lg font-semibold text-[#272223] mt-0.5 truncate">
          {{ guestName }}
        </p>
      </div>

      <!-- Open Button -->
      <button
        type="button"
        class="group inline-flex items-center gap-2.5 px-6 py-3 sm:py-3.5 rounded-full bg-[#5E232B] text-[#FAF6F0] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-[0_14px_30px_-10px_rgba(94,35,43,0.45)] hover:bg-[#272223] transition-all duration-300 cursor-pointer"
        @click="triggerOpenLetter"
      >
        <MailOpen class="w-4 h-4 text-[#F3D5DE] group-hover:scale-110 transition-transform" />
        <span>Open Our Love Letter</span>
      </button>
    </div>
  </section>
</template>
