<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyScrollReveal } from '@/design-system/global/animation-presets'
import { playTegelHeroSequence } from '@/design-system/templates/tegel/tegel.animations'
import { invitationService } from '@/services/invitation.service'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

import TegelCover from '@/components/templates/tegel/TegelCover.vue'
import TegelHero from '@/components/templates/tegel/TegelHero.vue'
import TegelOpeningAndQuote from '@/components/templates/tegel/TegelOpeningAndQuote.vue'
import TegelCouple from '@/components/templates/tegel/TegelCouple.vue'
import TegelEventsAndCountdown from '@/components/templates/tegel/TegelEventsAndCountdown.vue'
import TegelLoveStory from '@/components/templates/tegel/TegelLoveStory.vue'
import TegelGallery from '@/components/templates/tegel/TegelGallery.vue'
import TegelRsvpAndGift from '@/components/templates/tegel/TegelRsvpAndGift.vue'
import TegelClosing from '@/components/templates/tegel/TegelClosing.vue'
import TegelFloatingNav from '@/components/templates/tegel/TegelFloatingNav.vue'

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
    const notes = [293.66, 369.99, 440.0, 523.25, 587.33]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = notes[step % notes.length]
      step++
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 0.15)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.9)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 1.95)
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1700)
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
      playTegelHeroSequence(pageRef.value)
      const revealEls = gsap.utils.toArray<HTMLElement>('.tegel-reveal')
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
    const data = await invitationService.fetchInvitation('tegel')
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
  <div class="min-h-screen bg-[#FAF4E8] text-[#3B2922] font-sans overflow-x-hidden">
    <div v-if="loading" class="min-h-screen flex items-center justify-center p-6">
      <div class="text-center space-y-3 animate-pulse">
        <p class="font-serif text-2xl text-[#3B2922]">Memuat Tegel...</p>
        <p class="text-xs text-[#C86446] uppercase tracking-widest">SVARA BAHAGIA</p>
      </div>
    </div>

    <template v-else-if="invitation">
      <TegelCover
        :invitation="invitation"
        :guest-name="guestName"
        :is-open="isCoverOpen"
        @open="handleOpenInvitation"
      />

      <main v-show="isCoverOpen" ref="pageRef">
        <TegelHero :invitation="invitation" />
        <TegelOpeningAndQuote :invitation="invitation" />
        <TegelCouple :bride="invitation.bride" :groom="invitation.groom" />
        <TegelEventsAndCountdown
          :events="invitation.events"
          :target-iso="invitation.wedding_date_iso"
        />
        <TegelLoveStory :stories="invitation.love_stories" />
        <TegelGallery :items="invitation.gallery" />
        <TegelRsvpAndGift
          :wishes="wishes"
          :accounts="invitation.gift_accounts"
          :shipping-address="invitation.gift_address"
          :submitting="submittingRsvp"
          :default-guest-name="guestName"
          @submit-rsvp="handleSubmitRsvp"
        />
        <TegelClosing :invitation="invitation" />

        <TegelFloatingNav
          :is-playing="isPlaying"
          @toggle-music="toggleMusic"
        />
      </main>
    </template>
  </div>
</template>
