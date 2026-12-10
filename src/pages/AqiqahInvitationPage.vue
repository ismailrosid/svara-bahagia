<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { aqiqahService } from '@/services/aqiqah.service'
import type { AqiqahInvitationData, AqiqahTemplateSlug } from '@/types/aqiqah'

import LittleBlessingTemplate from '@/components/templates/aqiqah/LittleBlessingTemplate.vue'
import BarakahOfLifeTemplate from '@/components/templates/aqiqah/BarakahOfLifeTemplate.vue'
import WarmFamilyMomentsTemplate from '@/components/templates/aqiqah/WarmFamilyMomentsTemplate.vue'

const route = useRoute()
const invitation = ref<AqiqahInvitationData | null>(null)
const isLoading = ref(true)
const isSubmittingRsvp = ref(false)
const isPlaying = ref(false)

const currentSlug = computed<AqiqahTemplateSlug>(() => {
  const s = route.params.slug
  if (s === 'barakah-of-life' || s === 'warm-family-moments') return s
  return 'little-blessing'
})

const guestName = computed(() => {
  const q = route.query.to
  return typeof q === 'string' && q.trim() ? q.trim() : 'Bapak/Ibu/Saudara/i'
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
      gain.gain.exponentialRampToValueAtTime(0.036, audioCtx.currentTime + 0.18)
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 2.5)
      step += 1
    }

    isPlaying.value = true
    playNote()
    chimeInterval = window.setInterval(playNote, 2050)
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
    const newWish = await aqiqahService.submitRsvp(invitation.value.slug, payload)
    invitation.value.initial_wishes = [newWish, ...invitation.value.initial_wishes]
  } finally {
    isSubmittingRsvp.value = false
  }
}

async function loadAqiqah(slug: AqiqahTemplateSlug) {
  isLoading.value = true
  try {
    invitation.value = await aqiqahService.fetchAqiqah(slug)
  } finally {
    isLoading.value = false
  }
}

watch(currentSlug, (slug) => {
  loadAqiqah(slug)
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
      class="h-[100dvh] flex flex-col items-center justify-center gap-3 bg-[#FFFDF7] text-[#7E6B96]"
    >
      <div class="w-10 h-10 rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin" />
      <p class="text-xs font-semibold uppercase tracking-[0.22em]">
        Menyiapkan Undangan Aqiqah...
      </p>
    </div>

    <BarakahOfLifeTemplate
      v-else-if="invitation && invitation.slug === 'barakah-of-life'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <WarmFamilyMomentsTemplate
      v-else-if="invitation && invitation.slug === 'warm-family-moments'"
      :invitation="invitation"
      :guest-name="guestName"
      :is-submitting-rsvp="isSubmittingRsvp"
      :is-playing="isPlaying"
      @open="startAmbientMusic"
      @toggle-music="toggleMusic"
      @submit-rsvp="handleRsvpSubmit"
    />

    <LittleBlessingTemplate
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
