<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Calendar,
  CalendarDays,
  Clock,
  ExternalLink,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquareHeart,
  PartyPopper,
  Send,
  User,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { BirthdayInvitationData } from '@/types/birthday'
import type { RsvpWishItem } from '@/types/invitation'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps<{
  invitation: BirthdayInvitationData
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
    { label: 'Days', value: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0') },
    { label: 'Hours', value: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0') },
    { label: 'Mins', value: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0') },
    { label: 'Secs', value: String(Math.floor((diff / 1000) % 60)).padStart(2, '0') },
  ]
})

const rsvpName = ref('')
const rsvpAttendance = ref<'hadir' | 'ragu' | 'tidak_hadir'>('hadir')
const rsvpCount = ref(1)
const rsvpMessage = ref('')
const rsvpFeedback = ref('')

const attendanceOptions = [
  { value: 'hadir', label: "I'm Coming!" },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan Hadir' },
]

function handleRsvpSubmit() {
  if (!rsvpName.value.trim() || !rsvpMessage.value.trim()) {
    rsvpFeedback.value = 'Mohon lengkapi nama dan ucapan ulang tahunmu.'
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
  rsvpFeedback.value = "Awesome! Konfirmasi kehadiranmu sudah tercatat—see you at the party!"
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
    gsap.utils.toArray<HTMLElement>('.bash-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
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
  <div class="min-h-screen bg-[#050814] text-[#F8FAFC] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-br from-[#050814] via-[#131836] to-[#2E1065] flex items-center justify-center px-4 py-6"
    >
      <!-- Party Neon Glows -->
      <div class="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#EC4899]/30 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#7C3AED]/35 blur-3xl" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-4">
        <span class="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] shadow-lg">
          <PartyPopper class="w-3.5 h-3.5" />
          <span>Birthday Bash</span>
        </span>

        <div class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-3xl p-1 bg-gradient-to-tr from-[#EC4899] via-[#7C3AED] to-[#F97316] shadow-[0_0_45px_rgba(236,72,153,0.45)]">
          <img
            :src="invitation.celebrant.photo_url"
            :alt="invitation.celebrant.full_name"
            class="w-full h-full object-cover rounded-[20px]"
          />
          <span class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#050814] border border-[#EC4899] text-[#F8FAFC] text-xs font-extrabold uppercase tracking-wider">
            {{ invitation.celebrant.age_label }}
          </span>
        </div>

        <div class="space-y-1 pt-1">
          <h1 class="font-serif text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-[#F8FAFC] via-[#F9A8D4] to-[#FDBA74] bg-clip-text text-transparent">
            {{ invitation.celebrant.nickname }}
          </h1>
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#CBD5E1]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-[#0B1026]/85 border border-[#7C3AED]/50 px-4 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">Special Guest</p>
          <p class="font-serif text-base sm:text-lg font-bold text-white mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase shadow-[0_14px_35px_rgba(236,72,153,0.45)] hover:scale-105 transition-transform cursor-pointer"
          @click="handleOpen"
        >
          <span>Let's Celebrate</span>
          <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>

    <!-- MAIN INVITATION -->
    <main v-else ref="mainRef" class="pb-24">
      <!-- HERO -->
      <section
        id="bash-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#0B1026] to-[#050814] overflow-hidden"
      >
        <div class="pointer-events-none absolute top-12 right-8 w-64 h-64 rounded-full bg-[#7C3AED]/25 blur-3xl" />
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-[28px] p-1.5 bg-gradient-to-tr from-[#EC4899] via-[#7C3AED] to-[#F97316] shadow-[0_0_55px_rgba(124,58,237,0.35)]">
              <img :src="invitation.hero_photo_url" :alt="invitation.celebrant.full_name" class="w-full h-full object-cover rounded-[22px]" />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#050814] border border-[#F97316] text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em]">
                {{ invitation.celebrant.age_label }}
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-3 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-xs font-extrabold uppercase tracking-[0.26em] text-[#EC4899]">
              {{ invitation.birthday_headline }}
            </p>
            <h1 class="font-serif text-4xl sm:text-6xl font-black leading-[1.06] text-white">
              {{ invitation.celebrant.full_name }}
            </h1>
            <p class="text-sm sm:text-base text-[#CBD5E1] max-w-md mx-auto lg:mx-0">
              {{ invitation.celebrant.bio }}
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131836] border border-[#7C3AED]/60 text-xs sm:text-sm font-bold text-[#F8FAFC]">
              <CalendarDays class="w-4 h-4 text-[#F97316]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- BIRTHDAY MESSAGE & PROFILE -->
      <section id="bash-profile" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#0B1026]">
        <div class="max-w-4xl mx-auto rounded-[32px] bg-gradient-to-br from-[#131836] to-[#1E1B4B] border border-[#7C3AED]/45 p-7 sm:p-12 text-center space-y-6 bash-reveal">
          <div class="w-32 h-32 mx-auto rounded-full p-1 bg-gradient-to-r from-[#EC4899] to-[#F97316]">
            <img :src="invitation.celebrant.photo_url" :alt="invitation.celebrant.full_name" class="w-full h-full object-cover rounded-full" />
          </div>
          <p class="text-xs font-extrabold uppercase tracking-[0.24em] text-[#F97316]">Party Invitation</p>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold">{{ invitation.celebrant.nickname }}'s {{ invitation.celebrant.age_label }}</h2>
          <p class="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">{{ invitation.opening_message }}</p>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="bash-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#050814]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 bash-reveal">
            <p class="text-xs font-extrabold uppercase tracking-[0.26em] text-[#EC4899]">Countdown to Party</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-black">Venue &amp; Schedule</h2>

            <div v-if="invitation.sections.show_countdown" class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
              <div v-for="item in countdown" :key="item.label" class="rounded-2xl bg-[#131836] border border-[#EC4899]/40 py-3.5 sm:py-5 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-black text-white">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#F97316] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="bash-reveal rounded-[28px] bg-[#131836] border border-[#7C3AED]/50 p-6 sm:p-8 space-y-5"
            >
              <span class="inline-block px-3.5 py-1 rounded-full bg-[#EC4899]/20 border border-[#EC4899]/40 text-[#F9A8D4] text-[11px] font-bold uppercase tracking-wider">
                {{ ev.event_type_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-white">{{ ev.title }}</h3>
              <div class="space-y-2.5 text-sm text-[#CBD5E1]">
                <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#F97316]" /><span>{{ ev.date_label }}</span></p>
                <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#F97316]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <div>
                    <p class="font-bold text-white">{{ ev.venue_name }}</p>
                    <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                  </div>
                </div>
                <p v-if="invitation.sections.show_dress_code && ev.dress_code" class="pt-1 text-xs font-bold text-[#F9A8D4]">
                  Dress Code: {{ ev.dress_code }}
                </p>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                <span>Lihat Lokasi Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL PROGRAM -->
      <section v-if="invitation.sections.show_program && invitation.program.length" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#0B1026]">
        <div class="max-w-3xl mx-auto space-y-10">
          <div class="text-center space-y-2 bash-reveal">
            <p class="text-xs font-extrabold uppercase tracking-[0.24em] text-[#F97316]">Party Rundown</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Susunan Acara</h2>
          </div>

          <div class="space-y-4">
            <div
              v-for="item in invitation.program"
              :key="item.id"
              class="bash-reveal rounded-2xl bg-[#131836] border border-[#7C3AED]/40 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
            >
              <span class="px-3.5 py-1.5 rounded-full bg-[#7C3AED] text-white text-xs font-bold whitespace-nowrap self-start">
                {{ item.time_label }}
              </span>
              <h3 class="font-serif text-xl font-bold text-white">{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="bash-gallery" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#050814]">
        <div class="max-w-5xl mx-auto space-y-10">
          <div class="text-center space-y-2 bash-reveal">
            <p class="text-xs font-extrabold uppercase tracking-[0.24em] text-[#EC4899]">Highlights</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Party Gallery</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="bash-reveal group relative aspect-square rounded-3xl overflow-hidden border border-[#7C3AED]/45 cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="bash-rsvp" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#0B1026]">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 bash-reveal rounded-[28px] bg-[#131836] border border-[#EC4899]/45 p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-extrabold uppercase tracking-[0.24em] text-[#EC4899]">Join The Party</p>
              <h2 class="font-serif text-3xl font-bold mt-1">RSVP &amp; Birthday Wishes</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap kamu"
                class="w-full rounded-2xl bg-[#050814] border border-[#7C3AED]/50 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#EC4899]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="birthday-bash" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-[#050814] border border-[#7C3AED]/50 px-4 py-3 text-sm text-white focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tulis ucapan & harapan keren buat ulang tahunnya..."
                class="w-full rounded-2xl bg-[#050814] border border-[#7C3AED]/50 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#EC4899]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-bold text-[#F97316]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 bash-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold">Wishes ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#131836] border border-[#7C3AED]/40 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-bold text-sm text-white">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#EC4899]/25 text-[#F9A8D4]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#CBD5E1]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#050814] text-center space-y-4 border-t border-[#7C3AED]/30">
        <p class="text-xs font-extrabold uppercase tracking-[0.26em] text-[#F97316]">See You There!</p>
        <h2 class="font-serif text-4xl sm:text-6xl font-black">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs uppercase tracking-[0.22em] text-[#EC4899]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#94A3B8]/60">
          SVARA BAHAGIA • Birthday Bash
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#0B1026]/95 backdrop-blur-md border border-[#EC4899]/45 shadow-2xl"
        aria-label="Navigasi Undangan Party"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#F8FAFC] hover:bg-[#7C3AED]/30 cursor-pointer" @click="scrollToSection('bash-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#F8FAFC] hover:bg-[#7C3AED]/30 cursor-pointer" @click="scrollToSection('bash-profile')">
          <User class="w-4 h-4" /><span>Profil</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#F8FAFC] hover:bg-[#7C3AED]/30 cursor-pointer" @click="scrollToSection('bash-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#F8FAFC] hover:bg-[#7C3AED]/30 cursor-pointer" @click="scrollToSection('bash-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#F8FAFC] hover:bg-[#7C3AED]/30 cursor-pointer" @click="scrollToSection('bash-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#7C3AED]/45 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white flex items-center justify-center shrink-0 cursor-pointer"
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
          class="fixed inset-0 z-50 bg-[#050814]/95 backdrop-blur-md flex items-center justify-center p-4"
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
