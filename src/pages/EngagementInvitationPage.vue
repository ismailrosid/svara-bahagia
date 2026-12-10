<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { engagementService } from '@/services/engagement.service'
import type { EngagementInvitationData, EngagementTemplateSlug } from '@/types/engagement'

import ThePromiseTemplate from '@/components/templates/engagement/ThePromiseTemplate.vue'
import OurBeginningTemplate from '@/components/templates/engagement/OurBeginningTemplate.vue'
import FamilyGatheringTemplate from '@/components/templates/engagement/FamilyGatheringTemplate.vue'

const route = useRoute()
const invitation = ref<EngagementInvitationData | null>(null)
const isLoading = ref(true)
const isSubmittingRsvp = ref(false)
const isPlaying = ref(false)

const currentSlug = computed<EngagementTemplateSlug>(() => {
  const s = route.params.slug
  if (s === 'our-beginning' || s === 'family-gathering') return s
  return 'the-promise'
})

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
    if (audioCtx.state === 'suspended') audioCtx.resume()
    if (chimeInterval !== null) return

    const notes = [261.63, 329.63, 392.0, 440.0, 523.25]
    let step = 0
    const playNote = () => {
      if (!audioCtx || !isPlaying.value) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime)
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.038, audioCtx.currentTime + 0.18)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.5)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 2000)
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
    const newWish = await engagementService.submitRsvp(invitation.value.slug, payload)
    invitation.value.initial_wishes = [newWish, ...invitation.value.initial_wishes]
  } finally {
    isSubmittingRsvp.value = false
  }
}

async function loadEngagement(slug: EngagementTemplateSlug) {
  isLoading.value = true
  try {
    invitation.value = await engagementService.fetchEngagement(slug)
  } finally {
    isLoading.value = false
  }
}

watch(currentSlug, (slug) => {
  loadEngagement(slug)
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
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 bg-[#FAF6EF] text-[#7B6B65]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#B89352] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Undangan Pertunangan...
      </p>
    </div>

    <OurBeginningTemplate
      v-else-if="invitation && invitation.slug === 'our-beginning'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <FamilyGatheringTemplate
      v-else-if="invitation && invitation.slug === 'family-gathering'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <ThePromiseTemplate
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
