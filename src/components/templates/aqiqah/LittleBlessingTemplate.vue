<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Baby,
  Calendar,
  CalendarDays,
  Clock,
  Cloud,
  ExternalLink,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquareHeart,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { AqiqahInvitationData } from '@/types/aqiqah'
import type { RsvpWishItem } from '@/types/invitation'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps<{
  invitation: AqiqahInvitationData
  guestName: string
  isSubmittingRsvp: boolean
  isPlaying: boolean
}>()

const emit = defineEmits<{
  open: []
  toggleMusic: []
  submitRsvp: [payload: { guest_name: string; attendance: 'hadir' | 'ragu' | 'tidak_hadir'; guest_count: number; message: string }]
}>()

const isOpened = ref(false)
const mainRef = ref<HTMLElement | null>(null)
const lightboxIndex = ref<number | null>(null)

const now = ref(Date.now())
let timer: number | undefined
onMounted(() => {
  timer = window.setInterval(() => {
    now.value = Date.now()
  }, 1000)
})
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
  scrollCtx?.revert()
})

const countdown = computed(() => {
  const diff = Math.max(0, new Date(props.invitation.event_date_iso).getTime() - now.value)
  return [
    { label: 'Hari', value: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0') },
    { label: 'Jam', value: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0') },
    { label: 'Menit', value: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0') },
    { label: 'Detik', value: String(Math.floor((diff / 1000) % 60)).padStart(2, '0') },
  ]
})

const babyNamesDisplay = computed(() =>
  props.invitation.babies.map((b) => b.nickname).join(' & ')
)

const rsvpName = ref('')
const rsvpAttendance = ref<'hadir' | 'ragu' | 'tidak_hadir'>('hadir')
const rsvpCount = ref(1)
const rsvpMessage = ref('')
const rsvpFeedback = ref('')

const attendanceOptions = [
  { value: 'hadir', label: 'InsyaAllah Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan Hadir' },
]

function handleRsvpSubmit() {
  if (!rsvpName.value.trim() || !rsvpMessage.value.trim()) {
    rsvpFeedback.value = 'Mohon lengkapi nama dan doa Anda.'
    return
  }
  emit('submitRsvp', {
    guest_name: rsvpName.value.trim(),
    attendance: rsvpAttendance.value,
    guest_count: rsvpAttendance.value === 'tidak_hadir' ? 0 : Math.max(1, rsvpCount.value),
    message: rsvpMessage.value.trim(),
  })
  rsvpName.value = ''
  rsvpMessage.value = ''
  rsvpFeedback.value = 'Jazakumullahu Khairan! Konfirmasi dan doa Anda telah tercatat.'
}

function formatBadge(status: RsvpWishItem['attendance']) {
  if (status === 'hadir') return 'Hadir'
  if (status === 'ragu') return 'Masih Ragu'
  return 'Berhalangan'
}

let scrollCtx: gsap.Context | null = null
async function handleOpen() {
  isOpened.value = true
  emit('open')
  await nextTick()
  window.scrollTo({ top: 0 })

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !mainRef.value) return

  scrollCtx?.revert()
  scrollCtx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.lbl-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      )
    })
  }, mainRef.value)
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="min-h-screen bg-[#FFFDF7] text-[#3F3351] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#EDE9FE]/70 via-[#FFFDF7] to-[#FCE7F3]/55 flex items-center justify-center px-4 py-6"
    >
      <!-- Gentle Clouds & Stars -->
      <div class="pointer-events-none absolute top-10 left-8 text-[#A78BFA]/45 animate-pulse">
        <Cloud class="w-12 h-12" />
      </div>
      <div class="pointer-events-none absolute top-14 right-10 text-[#F472B6]/45 animate-pulse">
        <Sparkles class="w-8 h-8" />
      </div>

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <span class="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#EDE9FE] text-[#3F3351] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
          <Baby class="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>{{ invitation.headline }}</span>
        </span>

        <!-- Optional Baby Photo OR Cute Baby Illustration -->
        <div class="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-tr from-[#C4B5FD] via-[#FDE68A] to-[#FBCFE8] shadow-lg flex items-center justify-center">
          <img
            v-if="!invitation.sections.use_baby_illustration && invitation.hero_photo_url"
            :src="invitation.hero_photo_url"
            :alt="babyNamesDisplay"
            class="w-full h-full object-cover rounded-full"
          />
          <div v-else class="w-full h-full rounded-full bg-[#FFFDF7] flex items-center justify-center">
            <Baby class="w-16 h-16 text-[#8B5CF6]" />
          </div>
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-[#3F3351]">
            {{ babyNamesDisplay }}
          </h1>
          <p class="text-xs sm:text-sm font-semibold text-[#7E6B96]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-white/90 border border-[#C4B5FD]/50 px-4 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#7E6B96]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p class="font-serif text-base sm:text-lg font-bold text-[#3F3351] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#8B5CF6] text-white text-xs sm:text-sm font-bold tracking-[0.14em] uppercase shadow-lg hover:bg-[#3F3351] transition-colors cursor-pointer"
          @click="handleOpen"
        >
          <span>Buka Undangan</span>
          <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>

    <!-- MAIN INVITATION -->
    <main v-else ref="mainRef" class="pb-24">
      <!-- HERO -->
      <section
        id="lbl-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#EDE9FE]/50 via-[#FFFDF7] to-[#E0F2FE]/45"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-60 sm:w-72 sm:h-80 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-square rounded-[32px] p-2.5 bg-gradient-to-tr from-[#C4B5FD] via-[#FDE68A] to-[#FBCFE8] shadow-xl">
              <img :src="invitation.hero_photo_url" :alt="babyNamesDisplay" class="w-full h-full object-cover rounded-[24px]" />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#3F3351] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] flex items-center gap-1.5">
                <Baby class="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>Little Blessing • Aqiqah</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#8B5CF6]">
              {{ invitation.headline }}
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#3F3351]">
              {{ babyNamesDisplay }}
            </h1>
            <p class="font-serif italic text-sm sm:text-lg text-[#7E6B96]">
              “A Little Blessing, A Lifetime of Love”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDE9FE]/75 border border-[#C4B5FD] text-xs sm:text-sm font-bold text-[#3F3351]">
              <CalendarDays class="w-4 h-4 text-[#8B5CF6]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ISLAMIC OPENING & DOA -->
      <section class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FCE7F3]/40">
        <div class="max-w-3xl mx-auto text-center space-y-6 lbl-reveal">
          <template v-if="invitation.sections.show_islamic_content">
            <p v-if="invitation.islamic.show_basmalah" dir="rtl" class="font-serif text-2xl sm:text-3xl text-[#3F3351]">
              {{ invitation.islamic.basmalah_arabic }}
            </p>
            <p class="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#8B5CF6]">
              {{ invitation.islamic.salam_pembuka }}
            </p>
          </template>
          <p class="text-sm sm:text-base leading-relaxed text-[#7E6B96]">{{ invitation.opening_message }}</p>
          <div
            v-if="invitation.sections.show_islamic_content && invitation.islamic.show_doa"
            class="rounded-[26px] bg-white border border-[#C4B5FD]/50 p-6 sm:p-8 space-y-3 shadow-xs"
          >
            <p dir="rtl" class="font-serif text-xl sm:text-2xl text-[#3F3351]">{{ invitation.islamic.doa_arabic }}</p>
            <p class="font-serif italic text-sm sm:text-base text-[#7E6B96]">{{ invitation.islamic.doa_translation }}</p>
            <p v-if="invitation.islamic.doa_reference" class="text-xs font-bold uppercase tracking-widest text-[#8B5CF6]">
              — {{ invitation.islamic.doa_reference }}
            </p>
          </div>
        </div>
      </section>

      <!-- BABY & PARENT PROFILE -->
      <section id="lbl-baby" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF7]">
        <div class="max-w-4xl mx-auto space-y-10">
          <div class="text-center space-y-2 lbl-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#8B5CF6]">Buah Hati Tercinta</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Profil Bayi &amp; Orang Tua</h2>
          </div>

          <div class="grid grid-cols-1 gap-8" :class="invitation.babies.length > 1 ? 'md:grid-cols-2' : 'max-w-xl mx-auto'">
            <article
              v-for="baby in invitation.babies"
              :key="baby.id"
              class="lbl-reveal rounded-[28px] bg-[#EDE9FE]/45 border border-[#C4B5FD]/60 p-6 sm:p-8 text-center space-y-4"
            >
              <div v-if="baby.photo_url" class="w-36 h-36 mx-auto rounded-full p-1.5 bg-white shadow-md">
                <img :src="baby.photo_url" :alt="baby.full_name" class="w-full h-full object-cover rounded-full" />
              </div>
              <span v-if="invitation.sections.show_gender && baby.gender_label" class="inline-block px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#3F3351] text-xs font-bold">
                {{ baby.gender_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold">{{ baby.full_name }}</h3>
              <p class="text-xs sm:text-sm text-[#7E6B96]">
                Lahir: <strong class="text-[#3F3351]">{{ baby.birth_date_label }}</strong>
                <template v-if="invitation.sections.show_birth_place && baby.birth_place_label"> di {{ baby.birth_place_label }}</template>
              </p>
              <p v-if="baby.meaning_note" class="text-xs sm:text-sm italic text-[#7E6B96]">“{{ baby.meaning_note }}”</p>
            </article>
          </div>

          <div class="lbl-reveal max-w-xl mx-auto rounded-2xl bg-[#E0F2FE]/55 border border-[#BAE6FD] p-5 text-center space-y-1">
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7E6B96]">Bahagia Kami</p>
            <p class="font-serif text-lg font-bold text-[#3F3351]">
              {{ invitation.parents.father_name }} &amp; {{ invitation.parents.mother_name }}
            </p>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="lbl-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#8B5CF6] text-white">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 lbl-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.26em] text-[#FDE68A]">Menuju Hari Tasyakuran</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold">Waktu &amp; Lokasi Aqiqah</h2>

            <div v-if="invitation.sections.show_countdown" class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
              <div v-for="item in countdown" :key="item.label" class="rounded-2xl bg-white/15 border border-white/25 py-3.5 sm:py-5 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-bold">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#FDE68A] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="lbl-reveal rounded-[28px] bg-[#FFFDF7] text-[#3F3351] p-6 sm:p-8 shadow-xl space-y-5"
            >
              <h3 class="font-serif text-2xl sm:text-3xl font-bold">{{ ev.title }}</h3>
              <div class="space-y-2.5 text-sm text-[#7E6B96]">
                <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#8B5CF6]" /><span>{{ ev.date_label }}</span></p>
                <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#8B5CF6]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <div>
                    <p class="font-bold text-[#3F3351]">{{ ev.venue_name }}</p>
                    <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                  </div>
                </div>
              </div>
              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#8B5CF6] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#3F3351] transition-colors"
              >
                <span>Petunjuk Lokasi Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL PROGRAM -->
      <section v-if="invitation.sections.show_program && invitation.program.length" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF7]">
        <div class="max-w-3xl mx-auto space-y-8">
          <div class="text-center space-y-2 lbl-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#8B5CF6]">Susunan Acara</p>
            <h2 class="font-serif text-3xl font-bold">Rangkaian Aqiqah</h2>
          </div>
          <div class="space-y-3">
            <div v-for="item in invitation.program" :key="item.id" class="lbl-reveal rounded-2xl bg-[#EDE9FE]/45 border border-[#C4B5FD]/50 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <span class="px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#3F3351] text-xs font-bold self-start">{{ item.time_label }}</span>
              <h3 class="font-serif text-lg font-bold">{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="lbl-gallery" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#E0F2FE]/35">
        <div class="max-w-4xl mx-auto space-y-10">
          <div class="text-center space-y-2 lbl-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#8B5CF6]">Galeri Newborn</p>
            <h2 class="font-serif text-3xl font-bold">Momen Berharga {{ babyNamesDisplay }}</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="lbl-reveal aspect-square rounded-[26px] overflow-hidden border-2 border-white shadow-md cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="lbl-rsvp" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF7]">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 lbl-reveal rounded-[28px] bg-[#FCE7F3]/40 border border-[#FBCFE8] p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#8B5CF6]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-bold mt-1">RSVP &amp; Doa untuk Bayi</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full rounded-2xl bg-white border border-[#C4B5FD]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#8B5CF6]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="little-blessing" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#C4B5FD]/60 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan doa terbaik untuk buah hati..."
                class="w-full rounded-2xl bg-white border border-[#C4B5FD]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#8B5CF6]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-bold text-[#8B5CF6]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#8B5CF6] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#3F3351] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi & Doa' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 lbl-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold">Doa &amp; Ucapan ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#EDE9FE]/45 border border-[#C4B5FD]/50 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-bold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#FEF3C7] text-[#3F3351]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#7E6B96]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#3F3351] text-white text-center space-y-4">
        <p v-if="invitation.sections.show_islamic_content" class="text-xs font-semibold uppercase tracking-[0.2em] text-[#EDE9FE]">
          {{ invitation.islamic.salam_penutup }}
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold">{{ babyNamesDisplay }}</h2>
        <p class="text-sm sm:text-base text-white/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs font-semibold text-[#FDE68A]">{{ invitation.closing.family_signature }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-white/50">
          SVARA BAHAGIA • Little Blessing Aqiqah
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#C4B5FD]/55 shadow-xl"
        aria-label="Navigasi Undangan Aqiqah"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer" @click="scrollToSection('lbl-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer" @click="scrollToSection('lbl-baby')">
          <Baby class="w-4 h-4" /><span>Bayi</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer" @click="scrollToSection('lbl-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer" @click="scrollToSection('lbl-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer" @click="scrollToSection('lbl-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#C4B5FD]/45 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shrink-0 cursor-pointer"
          :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
          @click="emit('toggleMusic')"
        >
          <Volume2 v-if="isPlaying" class="w-4 h-4" />
          <VolumeX v-else class="w-4 h-4" />
        </button>
      </nav>

      <!-- LIGHTBOX -->
      <Teleport to="body">
        <div
          v-if="lightboxIndex !== null && invitation.gallery[lightboxIndex]"
          class="fixed inset-0 z-50 bg-[#3F3351]/92 backdrop-blur-md flex items-center justify-center p-4"
          @click.self="lightboxIndex = null"
        >
          <button type="button" class="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = null">
            <X class="w-5 h-5" />
          </button>
          <button type="button" class="absolute left-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = (lightboxIndex - 1 + invitation.gallery.length) % invitation.gallery.length">
            <ChevronLeft class="w-5 h-5" />
          </button>
          <div class="max-w-3xl text-center space-y-3">
            <img :src="invitation.gallery[lightboxIndex].photo_url" :alt="invitation.gallery[lightboxIndex].caption" class="max-h-[76vh] mx-auto rounded-2xl object-contain" />
            <p class="text-sm text-white/90">{{ invitation.gallery[lightboxIndex].caption }}</p>
          </div>
          <button type="button" class="absolute right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = (lightboxIndex + 1) % invitation.gallery.length">
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </Teleport>
    </main>
  </div>
</template>
