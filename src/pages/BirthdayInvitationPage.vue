<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { birthdayService } from '@/services/birthday.service'
import type { BirthdayInvitationData, BirthdayTemplateSlug } from '@/types/birthday'

import HappyLittleDayTemplate from '@/components/templates/birthday/HappyLittleDayTemplate.vue'
import BirthdayBashTemplate from '@/components/templates/birthday/BirthdayBashTemplate.vue'
import GoldenMomentsTemplate from '@/components/templates/birthday/GoldenMomentsTemplate.vue'

const route = useRoute()
const invitation = ref<BirthdayInvitationData | null>(null)
const isLoading = ref(true)
const isSubmittingRsvp = ref(false)
const isPlaying = ref(false)

const currentSlug = computed<BirthdayTemplateSlug>(() => {
  const s = route.params.slug
  if (s === 'birthday-bash' || s === 'golden-moments') return s
  return 'happy-little-day'
})

const guestName = computed(() => {
  const q = route.query.to
  return typeof q === 'string' && q.trim() ? q.trim() : 'Sahabat Tercinta'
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
    if (audioCtx.state === 'suspended') audioCtx.resume()
    if (chimeInterval !== null) return

    const notes = [261.63, 293.66, 329.63, 392.0, 523.25]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.2)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.3)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 1800)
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
  if (isPlaying.value) stopAmbientMusic()
  else startAmbientMusic()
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
    const newWish = await birthdayService.submitRsvp(invitation.value.slug, payload)
    invitation.value.initial_wishes = [newWish, ...invitation.value.initial_wishes]
  } finally {
    isSubmittingRsvp.value = false
  }
}

async function loadBirthday(slug: BirthdayTemplateSlug) {
  isLoading.value = true
  try {
    invitation.value = await birthdayService.fetchBirthday(slug)
  } finally {
    isLoading.value = false
  }
}

watch(currentSlug, (slug) => {
  loadBirthday(slug)
}, { immediate: true })

onUnmounted(() => {
  stopAmbientMusic()
  if (audioCtx) {
    audioCtx.close().catch(() => {})
    audioCtx = null
  }
})
</script>

<template>
  <div>
    <div
      v-if="isLoading"
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 bg-[#FFFBF2] text-[#6D5B80]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#EC4899] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Undangan Ulang Tahun...
      </p>
    </div>

    <BirthdayBashTemplate
      v-else-if="invitation && invitation.slug === 'birthday-bash'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <GoldenMomentsTemplate
      v-else-if="invitation && invitation.slug === 'golden-moments'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <HappyLittleDayTemplate
      v-else-if="invitation"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />
  </div>
</template>
