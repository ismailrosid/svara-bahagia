<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Cake,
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
  Sparkles,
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
const candlesBlown = ref(false)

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

const rsvpName = ref('')
const rsvpAttendance = ref<'hadir' | 'ragu' | 'tidak_hadir'>('hadir')
const rsvpCount = ref(1)
const rsvpMessage = ref('')
const rsvpFeedback = ref('')

const attendanceOptions = [
  { value: 'hadir', label: 'Pasti Datang!' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan Hadir' },
]

function handleRsvpSubmit() {
  if (!rsvpName.value.trim() || !rsvpMessage.value.trim()) {
    rsvpFeedback.value = 'Mohon lengkapi nama dan ucapan ulang tahun ya!'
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
  rsvpFeedback.value = 'Yeay! Konfirmasi dan ucapan ulang tahunmu sudah tersimpan!'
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
    gsap.utils.toArray<HTMLElement>('.hld-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'back.out(1.2)',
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
  <div class="min-h-screen bg-[#FFFBF2] text-[#3B2F4A] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#FCE7F3] via-[#FFFBF2] to-[#E0F2FE] flex items-center justify-center px-4 py-6"
    >
      <!-- Playful Pastel Balloons -->
      <div class="pointer-events-none absolute top-8 left-6 w-12 h-14 rounded-full bg-[#F9A8D4]/55 animate-bounce" style="animation-duration: 4s" />
      <div class="pointer-events-none absolute top-14 right-8 w-10 h-12 rounded-full bg-[#BAE6FD]/70 animate-bounce" style="animation-duration: 5s" />
      <div class="pointer-events-none absolute bottom-16 left-8 w-9 h-11 rounded-full bg-[#FDE68A]/75 animate-bounce" style="animation-duration: 4.5s" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <span class="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#FDE68A] text-[#3B2F4A] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] shadow-xs">
          <Cake class="w-3.5 h-3.5 text-[#EC4899]" />
          <span>Birthday Party Invitation</span>
        </span>

        <div class="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-tr from-[#F9A8D4] via-[#FDE68A] to-[#A7F3D0] shadow-xl">
          <img
            :src="invitation.celebrant.photo_url"
            :alt="invitation.celebrant.full_name"
            class="w-full h-full object-cover rounded-full"
          />
          <span class="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-[#7C3AED] text-white text-xs font-bold shadow-md">
            {{ invitation.celebrant.age_label }}
          </span>
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-[#3B2F4A]">
            {{ invitation.celebrant.nickname }}
          </h1>
          <p class="text-xs sm:text-sm font-semibold text-[#6D5B80]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-white/85 border-2 border-[#DDD6FE] px-4 py-2.5 shadow-xs">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#6D5B80] font-semibold">Khusus Untuk Sahabat</p>
          <p class="font-serif text-base sm:text-lg font-bold text-[#3B2F4A] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#EC4899] text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase shadow-lg hover:bg-[#7C3AED] transition-colors cursor-pointer"
          @click="handleOpen"
        >
          <span>Open Invitation</span>
          <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>

    <!-- MAIN INVITATION -->
    <main v-else ref="mainRef" class="pb-24">
      <!-- HERO -->
      <section
        id="hld-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#FCE7F3]/50 via-[#FFFBF2] to-[#E0F2FE]/45"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-60 sm:w-72 sm:h-80 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-square rounded-[32px] p-2.5 bg-gradient-to-tr from-[#F9A8D4] via-[#FDE68A] to-[#BAE6FD] shadow-xl">
              <img
                :src="invitation.hero_photo_url"
                :alt="invitation.celebrant.full_name"
                class="w-full h-full object-cover rounded-[24px]"
              />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#3B2F4A] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] flex items-center gap-1.5">
                <Sparkles class="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>{{ invitation.celebrant.age_label }}</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#EC4899]">
              {{ invitation.birthday_headline }}
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#3B2F4A]">
              {{ invitation.celebrant.full_name }}
            </h1>
            <p v-if="invitation.celebrant.parents_label" class="text-xs sm:text-sm font-medium text-[#6D5B80]">
              {{ invitation.celebrant.parents_label }}
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-xs sm:text-sm font-bold text-[#3B2F4A]">
              <CalendarDays class="w-4 h-4 text-[#EC4899]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- BIRTHDAY MESSAGE & INTERACTIVE CAKE -->
      <section class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FEF3C7]/45">
        <div class="max-w-3xl mx-auto text-center space-y-8 hld-reveal">
          <div class="space-y-3">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#EC4899]">Yuk Ikut Merayakan!</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2F4A]">Hari Bahagia {{ invitation.celebrant.nickname }}</h2>
            <p class="text-sm sm:text-base leading-relaxed text-[#6D5B80]">{{ invitation.opening_message }}</p>
          </div>

          <!-- Interactive Birthday Cake Candle Blowing -->
          <div class="max-w-sm mx-auto rounded-[28px] bg-white border-2 border-[#F9A8D4]/50 p-6 shadow-md space-y-4">
            <div class="flex justify-center">
              <svg viewBox="0 0 140 120" class="w-32 h-28" aria-label="Kue Ulang Tahun Interaktif">
                <!-- Candle Stick -->
                <rect x="65" y="26" width="10" height="28" rx="3" fill="#BAE6FD" />
                <!-- Animated Flame (visible when not blown) -->
                <path
                  v-if="!candlesBlown"
                  d="M70 6C75 14 76 22 70 25C64 22 65 14 70 6Z"
                  fill="#F59E0B"
                  class="animate-pulse"
                />
                <!-- Smoke Puff when blown -->
                <circle v-else cx="70" cy="18" r="5" fill="#CBD5E1" opacity="0.7" />
                <!-- Cake Top Layer -->
                <rect x="30" y="54" width="80" height="24" rx="10" fill="#FBCFE8" />
                <!-- Cake Bottom Layer -->
                <rect x="20" y="76" width="100" height="32" rx="12" fill="#FDE68A" />
                <circle cx="42" cy="92" r="4" fill="#EC4899" />
                <circle cx="70" cy="92" r="4" fill="#8B5CF6" />
                <circle cx="98" cy="92" r="4" fill="#10B981" />
              </svg>
            </div>

            <p class="text-xs sm:text-sm font-semibold text-[#3B2F4A]">
              {{ candlesBlown ? 'Yeay! Lilin sudah ditiup, semoga semua harapan baik terkabul!' : 'Bantu tiup lilin ulang tahunnya yuk!' }}
            </p>

            <button
              type="button"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              :class="candlesBlown ? 'bg-[#A7F3D0] text-[#3B2F4A]' : 'bg-[#EC4899] text-white hover:bg-[#7C3AED]'"
              @click="candlesBlown = !candlesBlown"
            >
              <PartyPopper class="w-4 h-4" />
              <span>{{ candlesBlown ? 'Nyalakan Lilin Lagi' : 'Tiup Lilin Sekarang!' }}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- BIRTHDAY PROFILE -->
      <section id="hld-profile" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFBF2]">
        <div class="max-w-3xl mx-auto rounded-[30px] bg-[#E0F2FE]/55 border-2 border-[#BAE6FD] p-6 sm:p-10 text-center space-y-4 hld-reveal">
          <div class="w-36 h-36 mx-auto rounded-full p-1.5 bg-white shadow-md">
            <img :src="invitation.celebrant.photo_url" :alt="invitation.celebrant.full_name" class="w-full h-full object-cover rounded-full" />
          </div>
          <span class="inline-block px-3.5 py-1 rounded-full bg-[#DDD6FE] text-[#3B2F4A] text-xs font-bold uppercase tracking-wider">
            Birthday Star • {{ invitation.celebrant.age_label }}
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold">{{ invitation.celebrant.full_name }}</h2>
          <p v-if="invitation.celebrant.birth_date_label" class="text-xs font-semibold uppercase tracking-widest text-[#6D5B80]">
            Lahir pada {{ invitation.celebrant.birth_date_label }}
          </p>
          <p v-if="invitation.celebrant.parents_label" class="text-sm font-medium text-[#3B2F4A]">
            {{ invitation.celebrant.parents_label }}
          </p>
          <p class="text-sm text-[#6D5B80] max-w-md mx-auto">“{{ invitation.celebrant.bio }}”</p>
        </div>
      </section>

      <!-- EVENT DETAILS & COUNTDOWN -->
      <section id="hld-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#7C3AED] text-white">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 hld-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.26em] text-[#FDE68A]">Hitung Mundur Pesta</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold">Waktu &amp; Lokasi Pesta</h2>

            <div
              v-if="invitation.sections.show_countdown"
              class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4"
            >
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
              class="hld-reveal rounded-[28px] bg-[#FFFBF2] text-[#3B2F4A] p-6 sm:p-8 shadow-xl space-y-5"
            >
              <span class="inline-block px-3.5 py-1 rounded-full bg-[#FCE7F3] text-[#EC4899] text-[11px] font-bold uppercase tracking-wider">
                {{ ev.event_type_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold">{{ ev.title }}</h3>
              <div class="space-y-2.5 text-sm text-[#6D5B80]">
                <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#EC4899]" /><span>{{ ev.date_label }}</span></p>
                <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#EC4899]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                  <div>
                    <p class="font-bold text-[#3B2F4A]">{{ ev.venue_name }}</p>
                    <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                  </div>
                </div>
                <p v-if="invitation.sections.show_dress_code && ev.dress_code" class="pt-1 text-xs font-semibold text-[#7C3AED]">
                  Dress Code: {{ ev.dress_code }}
                </p>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#EC4899] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#7C3AED] transition-colors"
              >
                <span>Lihat Lokasi Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL BIRTHDAY PROGRAM -->
      <section v-if="invitation.sections.show_program && invitation.program.length" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFBF2]">
        <div class="max-w-3xl mx-auto space-y-10">
          <div class="text-center space-y-2 hld-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#EC4899]">Rundown Acara</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Kegiatan Seru Bersama</h2>
          </div>

          <div class="space-y-4">
            <div
              v-for="item in invitation.program"
              :key="item.id"
              class="hld-reveal rounded-2xl bg-[#FCE7F3]/45 border border-[#F9A8D4]/50 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
            >
              <span class="px-3.5 py-1.5 rounded-full bg-[#FDE68A] text-[#3B2F4A] text-xs font-bold whitespace-nowrap self-start">
                {{ item.time_label }}
              </span>
              <div>
                <h3 class="font-serif text-xl font-bold">{{ item.title }}</h3>
                <p v-if="item.description" class="text-xs sm:text-sm text-[#6D5B80] mt-0.5">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="hld-gallery" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#E0F2FE]/40">
        <div class="max-w-5xl mx-auto space-y-10">
          <div class="text-center space-y-2 hld-reveal">
            <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#7C3AED]">Galeri Kenangan</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Momen Ceria {{ invitation.celebrant.nickname }}</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="hld-reveal group relative aspect-square rounded-[26px] overflow-hidden border-2 border-white shadow-md cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="hld-rsvp" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFBF2]">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 hld-reveal rounded-[28px] bg-[#FEF3C7]/55 border-2 border-[#FDE68A] p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.24em] text-[#EC4899]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-bold mt-1">RSVP &amp; Ucapan</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama tamu / sahabat"
                class="w-full rounded-2xl bg-white border border-[#F472B6]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#EC4899]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="happy-little-day" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#F472B6]/40 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan ucapan selamat ulang tahun..."
                class="w-full rounded-2xl bg-white border border-[#F472B6]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#EC4899]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-bold text-[#7C3AED]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#EC4899] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#7C3AED] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 hld-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold">Ucapan Sahabat ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#FCE7F3]/45 border border-[#F9A8D4]/45 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-bold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#FDE68A] text-[#3B2F4A]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#6D5B80]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#3B2F4A] text-white text-center space-y-4">
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-[#FDE68A]">Sampai Jumpa di Pesta!</p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-white/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs uppercase tracking-[0.22em] text-[#F9A8D4]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-white/50">
          SVARA BAHAGIA • Happy Little Day
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border-2 border-[#F9A8D4]/60 shadow-xl"
        aria-label="Navigasi Undangan Ulang Tahun"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#FCE7F3] cursor-pointer" @click="scrollToSection('hld-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#FCE7F3] cursor-pointer" @click="scrollToSection('hld-profile')">
          <User class="w-4 h-4" /><span>Profil</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#FCE7F3] cursor-pointer" @click="scrollToSection('hld-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#FCE7F3] cursor-pointer" @click="scrollToSection('hld-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold hover:bg-[#FCE7F3] cursor-pointer" @click="scrollToSection('hld-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#F9A8D4]/45 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-[#EC4899] text-white flex items-center justify-center shrink-0 cursor-pointer"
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
          class="fixed inset-0 z-50 bg-[#3B2F4A]/92 backdrop-blur-md flex items-center justify-center p-4"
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
