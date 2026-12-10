<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyScrollReveal } from '@/design-system/global/animation-presets'
import { playTimelessHeroSequence } from '@/design-system/templates/timeless-romance/timeless-romance.animations'
import { invitationService } from '@/services/invitation.service'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

import TimelessCover from '@/components/templates/timeless-romance/TimelessCover.vue'
import TimelessHero from '@/components/templates/timeless-romance/TimelessHero.vue'
import TimelessIntroAndQuote from '@/components/templates/timeless-romance/TimelessIntroAndQuote.vue'
import TimelessCouple from '@/components/templates/timeless-romance/TimelessCouple.vue'
import TimelessEventsAndCountdown from '@/components/templates/timeless-romance/TimelessEventsAndCountdown.vue'
import TimelessLoveStory from '@/components/templates/timeless-romance/TimelessLoveStory.vue'
import TimelessGallery from '@/components/templates/timeless-romance/TimelessGallery.vue'
import TimelessRsvpAndGift from '@/components/templates/timeless-romance/TimelessRsvpAndGift.vue'
import TimelessClosing from '@/components/templates/timeless-romance/TimelessClosing.vue'
import TimelessFloatingNav from '@/components/templates/timeless-romance/TimelessFloatingNav.vue'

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
    const notes = [329.63, 392.0, 440.0, 493.88, 587.33]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = notes[step % notes.length]
      step++
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.03, audioCtx.currentTime + 0.18)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.0)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.05)
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1800)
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
      playTimelessHeroSequence(pageRef.value)
      const revealEls = gsap.utils.toArray<HTMLElement>('.tr-reveal')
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
    const data = await invitationService.fetchInvitation('timeless-romance')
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
  <div class="min-h-screen bg-[#FBF8F4] text-[#342622] font-sans overflow-x-hidden">
    <div v-if="loading" class="min-h-screen flex items-center justify-center p-6">
      <div class="text-center space-y-3 animate-pulse">
        <p class="font-serif text-2xl text-[#342622] italic">Memuat Timeless Romance...</p>
        <p class="text-xs text-[#8A7872] uppercase tracking-widest">SVARA BAHAGIA</p>
      </div>
    </div>

    <template v-else-if="invitation">
      <TimelessCover
        :invitation="invitation"
        :guest-name="guestName"
        :is-open="isCoverOpen"
        @open="handleOpenInvitation"
      />

      <main v-show="isCoverOpen" ref="pageRef">
        <TimelessHero :invitation="invitation" />
        <TimelessIntroAndQuote :invitation="invitation" />
        <TimelessCouple :bride="invitation.bride" :groom="invitation.groom" />
        <TimelessEventsAndCountdown
          :events="invitation.events"
          :target-iso="invitation.wedding_date_iso"
        />
        <TimelessLoveStory :stories="invitation.love_stories" />
        <TimelessGallery :items="invitation.gallery" />
        <TimelessRsvpAndGift
          :wishes="wishes"
          :accounts="invitation.gift_accounts"
          :shipping-address="invitation.gift_address"
          :submitting="submittingRsvp"
          :default-guest-name="guestName"
          @submit-rsvp="handleSubmitRsvp"
        />
        <TimelessClosing :invitation="invitation" />

        <TimelessFloatingNav
          :is-playing="isPlaying"
          @toggle-music="toggleMusic"
        />
      </main>
    </template>
  </div>
</template>
