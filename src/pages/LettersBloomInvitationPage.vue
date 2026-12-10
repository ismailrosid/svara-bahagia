<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitationService } from '@/services/invitation.service'
import type { WeddingInvitationData } from '@/types/invitation'

import LettersBloomCover from '@/components/templates/letters-bloom/LettersBloomCover.vue'
import LettersBloomHero from '@/components/templates/letters-bloom/LettersBloomHero.vue'
import LettersBloomOpeningAndQuote from '@/components/templates/letters-bloom/LettersBloomOpeningAndQuote.vue'
import LettersBloomCouple from '@/components/templates/letters-bloom/LettersBloomCouple.vue'
import LettersBloomEventsAndCountdown from '@/components/templates/letters-bloom/LettersBloomEventsAndCountdown.vue'
import LettersBloomLoveStory from '@/components/templates/letters-bloom/LettersBloomLoveStory.vue'
import LettersBloomGallery from '@/components/templates/letters-bloom/LettersBloomGallery.vue'
import LettersBloomRsvpAndGift from '@/components/templates/letters-bloom/LettersBloomRsvpAndGift.vue'
import LettersBloomClosing from '@/components/templates/letters-bloom/LettersBloomClosing.vue'
import LettersBloomFloatingNav from '@/components/templates/letters-bloom/LettersBloomFloatingNav.vue'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()
const invitation = ref<WeddingInvitationData | null>(null)
const isLoading = ref(true)
const isOpened = ref(false)
const isPlaying = ref(false)
const isSubmittingRsvp = ref(false)
const mainRef = ref<HTMLElement | null>(null)

const guestName = computed(() => {
  const q = route.query.to
  return typeof q === 'string' && q.trim() ? q.trim() : 'Tamu Undangan'
})

let audioCtx: AudioContext | null = null
let chimeInterval: number | null = null

function startAmbientMusic() {
  if (typeof window === 'undefined') return
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      audioCtx = new Ctx()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }
    if (chimeInterval !== null) return

    // Soft romantic waltz-inspired piano arpeggio chime
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25]
    let step = 0

    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.5)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1850)
  } catch {
    isPlaying.value = false
  }
}

function stopAmbientMusic() {
  isPlaying.value = false
  if (chimeInterval !== null) {
    window.clearInterval(chimeInterval)
    chimeInterval = null
  }
}

function toggleMusic() {
  if (isPlaying.value) {
    stopAmbientMusic()
  } else {
    startAmbientMusic()
  }
}

let scrollCtx: gsap.Context | null = null

function initScrollAnimations() {
  if (!mainRef.value) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return

  scrollCtx?.revert()
  scrollCtx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.bloom-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      )
    })
  }, mainRef.value)
}

async function handleOpenInvitation() {
  isOpened.value = true
  startAmbientMusic()
  await nextTick()
  window.scrollTo({ top: 0 })
  initScrollAnimations()
}

async function handleRsvpSubmit(payload: {
  guest_name: string
  attendance: 'hadir' | 'ragu' | 'tidak_hadir'
  guest_count: number
  message: string
}) {
  if (!invitation.value) return
  isSubmittingRsvp.value = true
  try {
    const newWish = await invitationService.submitRsvp(invitation.value.slug, payload)
    invitation.value.initial_wishes = [newWish, ...invitation.value.initial_wishes]
  } finally {
    isSubmittingRsvp.value = false
  }
}

onMounted(async () => {
  try {
    invitation.value = await invitationService.fetchInvitation('letters-in-bloom')
  } finally {
    isLoading.value = false
  }
})

onUnmounted(() => {
  stopAmbientMusic()
  scrollCtx?.revert()
  if (audioCtx) {
    audioCtx.close().catch(() => {})
    audioCtx = null
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#FAF6F0] text-[#272223] overflow-x-hidden">
    <div
      v-if="isLoading"
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 text-[#7A6B69]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#5E232B] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Surat Undangan...
      </p>
    </div>

    <LettersBloomCover
      v-else-if="invitation && !isOpened"
      :groom-nickname="invitation.groom.nickname"
      :bride-nickname="invitation.bride.nickname"
      :wedding-date="invitation.wedding_date_display"
      :guest-name="guestName"
      :portrait-url="invitation.hero_photo_url"
      @open="handleOpenInvitation"
    />

    <main v-else-if="invitation" ref="mainRef" class="pb-20">
      <LettersBloomHero
        :groom-nickname="invitation.groom.nickname"
        :bride-nickname="invitation.bride.nickname"
        :wedding-date="invitation.wedding_date_display"
        :opening-title="invitation.opening_title"
        :hero-photo-url="invitation.hero_photo_url"
      />

      <LettersBloomOpeningAndQuote
        :opening-subtitle="invitation.opening_subtitle"
        :quote="invitation.quote"
      />

      <LettersBloomCouple :bride="invitation.bride" :groom="invitation.groom" />

      <LettersBloomEventsAndCountdown
        :target-iso="invitation.wedding_date_iso"
        :events="invitation.events"
      />

      <LettersBloomLoveStory :stories="invitation.love_stories" />

      <LettersBloomGallery :photos="invitation.gallery" />

      <LettersBloomRsvpAndGift
        :wishes="invitation.initial_wishes"
        :bank-accounts="invitation.gift_accounts"
        :gift-shipping="invitation.gift_address"
        :is-submitting="isSubmittingRsvp"
        @submit-rsvp="handleRsvpSubmit"
      />

      <LettersBloomClosing
        :bride-nickname="invitation.bride.nickname"
        :groom-nickname="invitation.groom.nickname"
        :wedding-date="invitation.wedding_date_display"
      />

      <LettersBloomFloatingNav :is-playing="isPlaying" @toggle-music="toggleMusic" />
    </main>
  </div>
</template>
