<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitationService } from '@/services/invitation.service'
import type { WeddingInvitationData } from '@/types/invitation'

import RupaBaliCover from '@/components/templates/rupa-bali/RupaBaliCover.vue'
import RupaBaliHero from '@/components/templates/rupa-bali/RupaBaliHero.vue'
import RupaBaliOpeningAndQuote from '@/components/templates/rupa-bali/RupaBaliOpeningAndQuote.vue'
import RupaBaliCouple from '@/components/templates/rupa-bali/RupaBaliCouple.vue'
import RupaBaliEventsAndCountdown from '@/components/templates/rupa-bali/RupaBaliEventsAndCountdown.vue'
import RupaBaliLoveStory from '@/components/templates/rupa-bali/RupaBaliLoveStory.vue'
import RupaBaliGallery from '@/components/templates/rupa-bali/RupaBaliGallery.vue'
import RupaBaliRsvpAndGift from '@/components/templates/rupa-bali/RupaBaliRsvpAndGift.vue'
import RupaBaliClosing from '@/components/templates/rupa-bali/RupaBaliClosing.vue'
import RupaBaliFloatingNav from '@/components/templates/rupa-bali/RupaBaliFloatingNav.vue'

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

// Gentle Balinese pelog-inspired ambient chime via Web Audio API (plays only after explicit user interaction)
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

    const notes = [293.66, 329.63, 392.0, 440.0, 523.25] // D4, E4, G4, A4, C5
    let step = 0

    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 0.15)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.5)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1900)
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
    gsap.utils.toArray<HTMLElement>('.bali-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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
    invitation.value = await invitationService.fetchInvitation('rupa-bali')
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
  <div class="min-h-screen bg-[#FAF6EE] text-[#23201D] overflow-x-hidden">
    <!-- Loading -->
    <div
      v-if="isLoading"
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 text-[#6F6B64]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#C49A45] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Undangan Rupa Bali...
      </p>
    </div>

    <!-- Cover -->
    <RupaBaliCover
      v-else-if="invitation && !isOpened"
      :groom-nickname="invitation.groom.nickname"
      :bride-nickname="invitation.bride.nickname"
      :wedding-date="invitation.wedding_date_display"
      :guest-name="guestName"
      :portrait-url="invitation.hero_photo_url"
      @open="handleOpenInvitation"
    />

    <!-- Main Experience -->
    <main v-else-if="invitation" ref="mainRef" class="pb-20">
      <RupaBaliHero
        :groom-nickname="invitation.groom.nickname"
        :bride-nickname="invitation.bride.nickname"
        :wedding-date="invitation.wedding_date_display"
        :opening-title="invitation.opening_title"
        :hero-photo-url="invitation.hero_photo_url"
      />

      <RupaBaliOpeningAndQuote
        :opening-subtitle="invitation.opening_subtitle"
        :quote="invitation.quote"
      />

      <RupaBaliCouple :bride="invitation.bride" :groom="invitation.groom" />

      <RupaBaliEventsAndCountdown
        :target-iso="invitation.wedding_date_iso"
        :events="invitation.events"
      />

      <RupaBaliLoveStory :stories="invitation.love_stories" />

      <RupaBaliGallery :photos="invitation.gallery" />

      <RupaBaliRsvpAndGift
        :wishes="invitation.initial_wishes"
        :bank-accounts="invitation.gift_accounts"
        :gift-shipping="invitation.gift_address"
        :is-submitting="isSubmittingRsvp"
        @submit-rsvp="handleRsvpSubmit"
      />

      <RupaBaliClosing
        :bride-nickname="invitation.bride.nickname"
        :groom-nickname="invitation.groom.nickname"
        :wedding-date="invitation.wedding_date_display"
      />

      <RupaBaliFloatingNav :is-playing="isPlaying" @toggle-music="toggleMusic" />
    </main>
  </div>
</template>
