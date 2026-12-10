<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyScrollReveal } from '@/design-system/global/animation-presets'
import { playMountainHeroSequence } from '@/design-system/templates/mountains/mountains.animations'
import { invitationService } from '@/services/invitation.service'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

import MountainsCover from '@/components/templates/mountains/MountainsCover.vue'
import MountainsHero from '@/components/templates/mountains/MountainsHero.vue'
import MountainsOpeningAndQuote from '@/components/templates/mountains/MountainsOpeningAndQuote.vue'
import MountainsCouple from '@/components/templates/mountains/MountainsCouple.vue'
import MountainsEventsAndCountdown from '@/components/templates/mountains/MountainsEventsAndCountdown.vue'
import MountainsLoveStory from '@/components/templates/mountains/MountainsLoveStory.vue'
import MountainsGallery from '@/components/templates/mountains/MountainsGallery.vue'
import MountainsRsvpAndGift from '@/components/templates/mountains/MountainsRsvpAndGift.vue'
import MountainsClosing from '@/components/templates/mountains/MountainsClosing.vue'
import MountainsFloatingNav from '@/components/templates/mountains/MountainsFloatingNav.vue'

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

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }
    const notes = [261.63, 293.66, 349.23, 392.0, 440.0]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = notes[step % notes.length]
      step++
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 0.2)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.2)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.25)
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1900)
  } catch {
    isPlaying.value = false
  }
}

const stopAmbience = () => {
  isPlaying.value = false
  if (audioEl) audioEl.pause()
  if (chimeInterval !== null) {
    clearInterval(chimeInterval)
    chimeInterval = null
  }
}

const toggleMusic = () => {
  if (isPlaying.value) stopAmbience()
  else startSoftAmbience()
}

const initScrollAnimations = () => {
  if (prefersReducedMotion.value || !pageRef.value) return
  gsapCtx = gsap.context(() => {
    if (pageRef.value) {
      playMountainHeroSequence(pageRef.value)
      const revealEls = gsap.utils.toArray<HTMLElement>('.mt-reveal')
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
    const data = await invitationService.fetchInvitation('mountains')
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
  <div class="min-h-screen bg-[#FAF8F3] text-[#2B3E31] font-sans overflow-x-hidden">
    <div v-if="loading" class="min-h-screen flex items-center justify-center p-6">
      <div class="text-center space-y-3 animate-pulse">
        <p class="font-serif text-2xl text-[#2B3E31] italic">Memuat Mountains...</p>
        <p class="text-xs text-[#647056] uppercase tracking-widest">SVARA BAHAGIA</p>
      </div>
    </div>

    <template v-else-if="invitation">
      <MountainsCover
        :invitation="invitation"
        :guest-name="guestName"
        :is-open="isCoverOpen"
        @open="handleOpenInvitation"
      />

      <main v-show="isCoverOpen" ref="pageRef">
        <MountainsHero :invitation="invitation" />
        <MountainsOpeningAndQuote :invitation="invitation" />
        <MountainsCouple :bride="invitation.bride" :groom="invitation.groom" />
        <MountainsEventsAndCountdown
          :events="invitation.events"
          :target-iso="invitation.wedding_date_iso"
        />
        <MountainsLoveStory :stories="invitation.love_stories" />
        <MountainsGallery :items="invitation.gallery" />
        <MountainsRsvpAndGift
          :wishes="wishes"
          :accounts="invitation.gift_accounts"
          :shipping-address="invitation.gift_address"
          :submitting="submittingRsvp"
          :default-guest-name="guestName"
          @submit-rsvp="handleSubmitRsvp"
        />
        <MountainsClosing :invitation="invitation" />

        <MountainsFloatingNav
          :is-playing="isPlaying"
          @toggle-music="toggleMusic"
        />
      </main>
    </template>
  </div>
</template>
