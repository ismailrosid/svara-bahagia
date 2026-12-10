<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitationService } from '@/services/invitation.service'
import type { WeddingInvitationData } from '@/types/invitation'

import SeomraCover from '@/components/templates/seomra/SeomraCover.vue'
import SeomraHero from '@/components/templates/seomra/SeomraHero.vue'
import SeomraOpeningAndQuote from '@/components/templates/seomra/SeomraOpeningAndQuote.vue'
import SeomraCouple from '@/components/templates/seomra/SeomraCouple.vue'
import SeomraEventsAndCountdown from '@/components/templates/seomra/SeomraEventsAndCountdown.vue'
import SeomraLoveStory from '@/components/templates/seomra/SeomraLoveStory.vue'
import SeomraGallery from '@/components/templates/seomra/SeomraGallery.vue'
import SeomraRsvpAndGift from '@/components/templates/seomra/SeomraRsvpAndGift.vue'
import SeomraClosing from '@/components/templates/seomra/SeomraClosing.vue'
import SeomraFloatingNav from '@/components/templates/seomra/SeomraFloatingNav.vue'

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

    // Minimalist ambient piano-like tones
    const notes = [220.0, 261.63, 329.63, 392.0, 440.0]
    let step = 0

    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.038, audioCtx.currentTime + 0.2)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.6)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.7)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 2100)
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
    gsap.utils.toArray<HTMLElement>('.seomra-reveal').forEach((el) => {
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
    invitation.value = await invitationService.fetchInvitation('seomra')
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
  <div class="min-h-screen bg-[#F8F7F3] text-[#171717] overflow-x-hidden">
    <div
      v-if="isLoading"
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 text-[#75685D] bg-[#171717]"
    >
      <div class="w-10 h-10 border-2 border-[#DED7CC] border-t-transparent rounded-full animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#DED7CC]">
        Menyiapkan Seomra...
      </p>
    </div>

    <SeomraCover
      v-else-if="invitation && !isOpened"
      :groom-nickname="invitation.groom.nickname"
      :bride-nickname="invitation.bride.nickname"
      :wedding-date="invitation.wedding_date_display"
      :guest-name="guestName"
      :portrait-url="invitation.hero_photo_url"
      @open="handleOpenInvitation"
    />

    <main v-else-if="invitation" ref="mainRef" class="pb-20">
      <SeomraHero
        :groom-nickname="invitation.groom.nickname"
        :bride-nickname="invitation.bride.nickname"
        :wedding-date="invitation.wedding_date_display"
        :opening-title="invitation.opening_title"
        :hero-photo-url="invitation.hero_photo_url"
      />

      <SeomraOpeningAndQuote
        :opening-subtitle="invitation.opening_subtitle"
        :quote="invitation.quote"
      />

      <SeomraCouple :bride="invitation.bride" :groom="invitation.groom" />

      <SeomraEventsAndCountdown
        :target-iso="invitation.wedding_date_iso"
        :events="invitation.events"
      />

      <SeomraLoveStory :stories="invitation.love_stories" />

      <SeomraGallery :photos="invitation.gallery" />

      <SeomraRsvpAndGift
        :wishes="invitation.initial_wishes"
        :bank-accounts="invitation.gift_accounts"
        :gift-shipping="invitation.gift_address"
        :is-submitting="isSubmittingRsvp"
        @submit-rsvp="handleRsvpSubmit"
      />

      <SeomraClosing
        :bride-nickname="invitation.bride.nickname"
        :groom-nickname="invitation.groom.nickname"
        :wedding-date="invitation.wedding_date_display"
        :photo-url="invitation.hero_photo_url"
        :closing-message="invitation.closing.message"
      />

      <SeomraFloatingNav :is-playing="isPlaying" @toggle-music="toggleMusic" />
    </main>
  </div>
</template>
