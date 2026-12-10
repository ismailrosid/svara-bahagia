<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyScrollReveal } from '@/design-system/global/animation-presets'
import { playHeroEntranceSequence } from '@/design-system/templates/mulyo/mulyo.animations'
import { invitationService } from '@/services/invitation.service'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

import MulyoCover from '@/components/templates/mulyo/MulyoCover.vue'
import MulyoHero from '@/components/templates/mulyo/MulyoHero.vue'
import MulyoQuote from '@/components/templates/mulyo/MulyoQuote.vue'
import MulyoCouple from '@/components/templates/mulyo/MulyoCouple.vue'
import MulyoEvents from '@/components/templates/mulyo/MulyoEvents.vue'
import MulyoCountdown from '@/components/templates/mulyo/MulyoCountdown.vue'
import MulyoLoveStory from '@/components/templates/mulyo/MulyoLoveStory.vue'
import MulyoGallery from '@/components/templates/mulyo/MulyoGallery.vue'
import MulyoRsvp from '@/components/templates/mulyo/MulyoRsvp.vue'
import MulyoGift from '@/components/templates/mulyo/MulyoGift.vue'
import MulyoClosing from '@/components/templates/mulyo/MulyoClosing.vue'
import MulyoFloatingNav from '@/components/templates/mulyo/MulyoFloatingNav.vue'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()
const { prefersReducedMotion } = useReducedMotion()

const invitation = ref<WeddingInvitationData | null>(null)
const wishes = ref<RsvpWishItem[]>([])
const loading = ref(true)
const submittingRsvp = ref(false)
const isCoverOpen = ref(false)
const isPlaying = ref(false)
const pageRef = ref<HTMLElement | null>(null)

let gsapCtx: gsap.Context | null = null
let audioEl: HTMLAudioElement | null = null
let audioCtx: AudioContext | null = null
let chimeInterval: number | null = null

const guestName = computed(() => {
  const raw = route.query.to
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim()
  }
  return 'Tamu Undangan'
})

const startSoftAmbience = () => {
  if (invitation.value?.music.audio_url) {
    if (!audioEl) {
      audioEl = new Audio(invitation.value.music.audio_url)
      audioEl.loop = true
    }
    audioEl.play().catch(() => {})
    isPlaying.value = true
    return
  }

  // Gentle Web Audio API pentatonic chime fallback when no external MP3 is configured
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = notes[step % notes.length]
      step++
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.15)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 1.85)
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1600)
  } catch {
    isPlaying.value = false
  }
}

const stopAmbience = () => {
  isPlaying.value = false
  if (audioEl) {
    audioEl.pause()
  }
  if (chimeInterval !== null) {
    clearInterval(chimeInterval)
    chimeInterval = null
  }
}

const toggleMusic = () => {
  if (isPlaying.value) {
    stopAmbience()
  } else {
    startSoftAmbience()
  }
}

const initScrollAnimations = () => {
  if (prefersReducedMotion.value || !pageRef.value) return
  gsapCtx = gsap.context(() => {
    if (pageRef.value) {
      playHeroEntranceSequence(pageRef.value)
      const revealEls = gsap.utils.toArray<HTMLElement>('.mulyo-reveal')
      applyScrollReveal(revealEls)
    }
  }, pageRef.value)
}

const handleOpenInvitation = async () => {
  isCoverOpen.value = true
  startSoftAmbience()
  await nextTick()
  initScrollAnimations()
}

const handleSubmitRsvp = async (payload: Omit<RsvpWishItem, 'id' | 'created_at'>) => {
  if (!invitation.value) return
  submittingRsvp.value = true
  try {
    const saved = await invitationService.submitRsvp(invitation.value.slug, payload)
    wishes.value = [saved, ...wishes.value]
  } finally {
    submittingRsvp.value = false
  }
}

onMounted(async () => {
  try {
    const data = await invitationService.fetchInvitation('mulyo')
    invitation.value = data
    wishes.value = data.initial_wishes
  } finally {
    loading.value = false
  }
})

onUnmounted(() => {
  stopAmbience()
  audioCtx?.close().catch(() => {})
  gsapCtx?.revert()
})
</script>

<template>
  <div class="min-h-screen bg-[#FAF6EF] text-[#3D3028] font-sans overflow-x-hidden">
    <!-- Loading -->
    <div v-if="loading" class="min-h-screen flex items-center justify-center p-6">
      <div class="text-center space-y-3 animate-pulse">
        <p class="font-serif text-2xl text-[#3D3028] italic">Memuat Undangan Mulyo...</p>
        <p class="text-xs text-[#7A6A5C] uppercase tracking-widest">SVARA BAHAGIA</p>
      </div>
    </div>

    <template v-else-if="invitation">
      <!-- A. Cover / Opening -->
      <MulyoCover
        :invitation="invitation"
        :guest-name="guestName"
        :is-open="isCoverOpen"
        @open="handleOpenInvitation"
      />

      <!-- Main Invitation Content -->
      <main v-show="isCoverOpen" ref="pageRef">
        <MulyoHero :invitation="invitation" />
        <MulyoQuote :quote="invitation.quote" />
        <MulyoCouple :bride="invitation.bride" :groom="invitation.groom" />
        <MulyoEvents :events="invitation.events" />
        <MulyoCountdown
          :target-iso="invitation.wedding_date_iso"
          :date-display="invitation.wedding_date_display"
        />
        <MulyoLoveStory :stories="invitation.love_stories" />
        <MulyoGallery :items="invitation.gallery" />
        <MulyoRsvp
          :wishes="wishes"
          :submitting="submittingRsvp"
          :default-guest-name="guestName"
          @submit-rsvp="handleSubmitRsvp"
        />
        <MulyoGift
          :accounts="invitation.gift_accounts"
          :shipping-address="invitation.gift_address"
        />
        <MulyoClosing :invitation="invitation" />

        <MulyoFloatingNav
          :is-playing="isPlaying"
          @toggle-music="toggleMusic"
        />
      </main>
    </template>
  </div>
</template>
