<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitationService } from '@/services/invitation.service'
import type { WeddingInvitationData } from '@/types/invitation'

import WhisperingDawnCover from '@/components/templates/whispering-dawn/WhisperingDawnCover.vue'
import WhisperingDawnHero from '@/components/templates/whispering-dawn/WhisperingDawnHero.vue'
import WhisperingDawnOpeningAndQuote from '@/components/templates/whispering-dawn/WhisperingDawnOpeningAndQuote.vue'
import WhisperingDawnCouple from '@/components/templates/whispering-dawn/WhisperingDawnCouple.vue'
import WhisperingDawnEventsAndCountdown from '@/components/templates/whispering-dawn/WhisperingDawnEventsAndCountdown.vue'
import WhisperingDawnLoveStory from '@/components/templates/whispering-dawn/WhisperingDawnLoveStory.vue'
import WhisperingDawnGallery from '@/components/templates/whispering-dawn/WhisperingDawnGallery.vue'
import WhisperingDawnRsvpAndGift from '@/components/templates/whispering-dawn/WhisperingDawnRsvpAndGift.vue'
import WhisperingDawnClosing from '@/components/templates/whispering-dawn/WhisperingDawnClosing.vue'
import WhisperingDawnFloatingNav from '@/components/templates/whispering-dawn/WhisperingDawnFloatingNav.vue'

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

    const notes = [261.63, 293.66, 329.63, 392.0, 440.0]
    let step = 0

    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.2)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.6)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1950)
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
    gsap.utils.toArray<HTMLElement>('.dawn-reveal').forEach((el) => {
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
    invitation.value = await invitationService.fetchInvitation('whispering-dawn')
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
  <div class="min-h-screen bg-[#FAF6EF] text-[#59634F] overflow-x-hidden">
    <div
      v-if="isLoading"
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 text-[#A39383]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#A7B19A] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Undangan Whispering Dawn...
      </p>
    </div>

    <WhisperingDawnCover
      v-else-if="invitation && !isOpened"
      :groom-nickname="invitation.groom.nickname"
      :bride-nickname="invitation.bride.nickname"
      :wedding-date="invitation.wedding_date_display"
      :guest-name="guestName"
      :portrait-url="invitation.hero_photo_url"
      @open="handleOpenInvitation"
    />

    <main v-else-if="invitation" ref="mainRef" class="pb-20">
      <WhisperingDawnHero
        :groom-nickname="invitation.groom.nickname"
        :bride-nickname="invitation.bride.nickname"
        :wedding-date="invitation.wedding_date_display"
        :opening-title="invitation.opening_title"
        :hero-photo-url="invitation.hero_photo_url"
      />

      <WhisperingDawnOpeningAndQuote
        :opening-subtitle="invitation.opening_subtitle"
        :quote="invitation.quote"
      />

      <WhisperingDawnCouple :bride="invitation.bride" :groom="invitation.groom" />

      <WhisperingDawnEventsAndCountdown
        :target-iso="invitation.wedding_date_iso"
        :events="invitation.events"
      />

      <WhisperingDawnLoveStory :stories="invitation.love_stories" />

      <WhisperingDawnGallery :photos="invitation.gallery" />

      <WhisperingDawnRsvpAndGift
        :wishes="invitation.initial_wishes"
        :bank-accounts="invitation.gift_accounts"
        :gift-shipping="invitation.gift_address"
        :is-submitting="isSubmittingRsvp"
        @submit-rsvp="handleRsvpSubmit"
      />

      <WhisperingDawnClosing
        :bride-nickname="invitation.bride.nickname"
        :groom-nickname="invitation.groom.nickname"
        :wedding-date="invitation.wedding_date_display"
      />

      <WhisperingDawnFloatingNav :is-playing="isPlaying" @toggle-music="toggleMusic" />
    </main>
  </div>
</template>
