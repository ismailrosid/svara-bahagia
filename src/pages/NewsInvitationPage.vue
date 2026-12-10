<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { applyScrollReveal } from '@/design-system/global/animation-presets'
import {
  initNewsEditorialMotion,
  playNewsMagazineReveal,
} from '@/design-system/templates/news/news.animations'
import { invitationService } from '@/services/invitation.service'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

import NewsCover from '@/components/templates/news/NewsCover.vue'
import NewsHero from '@/components/templates/news/NewsHero.vue'
import NewsAnnouncementAndQuote from '@/components/templates/news/NewsAnnouncementAndQuote.vue'
import NewsCouple from '@/components/templates/news/NewsCouple.vue'
import NewsEventsAndCountdown from '@/components/templates/news/NewsEventsAndCountdown.vue'
import NewsLoveStory from '@/components/templates/news/NewsLoveStory.vue'
import NewsGallery from '@/components/templates/news/NewsGallery.vue'
import NewsRsvpAndGift from '@/components/templates/news/NewsRsvpAndGift.vue'
import NewsClosing from '@/components/templates/news/NewsClosing.vue'
import NewsFloatingNav from '@/components/templates/news/NewsFloatingNav.vue'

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
    const notes = [293.66, 349.23, 392.0, 440.0, 523.25]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = notes[step % notes.length]
      step++
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.028, audioCtx.currentTime + 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.9)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 1.95)
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1750)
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
      initNewsEditorialMotion(pageRef.value)
      playNewsMagazineReveal(pageRef.value)
      const revealEls = gsap.utils.toArray<HTMLElement>('.news-reveal')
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
    const data = await invitationService.fetchInvitation('news')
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
  <div class="min-h-screen bg-[#FAF8F5] text-[#1A1817] font-sans overflow-x-hidden">
    <div v-if="loading" class="min-h-screen flex items-center justify-center p-6">
      <div class="text-center space-y-3 animate-pulse">
        <p class="font-serif text-2xl text-[#1A1817] italic">Memuat Edisi News...</p>
        <p class="text-xs text-[#4A4643] uppercase tracking-widest">SVARA BAHAGIA</p>
      </div>
    </div>

    <template v-else-if="invitation">
      <NewsCover
        :invitation="invitation"
        :guest-name="guestName"
        :is-open="isCoverOpen"
        @open="handleOpenInvitation"
      />

      <main v-show="isCoverOpen" ref="pageRef">
        <NewsHero :invitation="invitation" />
        <NewsAnnouncementAndQuote :invitation="invitation" />
        <NewsCouple :bride="invitation.bride" :groom="invitation.groom" />
        <NewsEventsAndCountdown
          :events="invitation.events"
          :target-iso="invitation.wedding_date_iso"
        />
        <NewsLoveStory :stories="invitation.love_stories" />
        <NewsGallery :items="invitation.gallery" />
        <NewsRsvpAndGift
          :wishes="wishes"
          :accounts="invitation.gift_accounts"
          :shipping-address="invitation.gift_address"
          :submitting="submittingRsvp"
          :default-guest-name="guestName"
          @submit-rsvp="handleSubmitRsvp"
        />
        <NewsClosing :invitation="invitation" />

        <NewsFloatingNav
          :is-playing="isPlaying"
          @toggle-music="toggleMusic"
        />
      </main>
    </template>
  </div>
</template>
