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
  { value: 'hadir', label: 'Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan Hadir' },
]

function handleRsvpSubmit() {
  if (!rsvpName.value.trim() || !rsvpMessage.value.trim()) {
    rsvpFeedback.value = 'Mohon lengkapi nama dan ucapan Anda.'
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
  rsvpFeedback.value = 'Terima kasih! Konfirmasi kehadiran dan doa Anda telah tercatat.'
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
    gsap.utils.toArray<HTMLElement>('.gm-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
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
  <div class="min-h-screen bg-[#FAF6EF] text-[#191614] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-[#191614] text-[#FAF6EF] flex items-center justify-center px-5 py-6"
    >
      <div class="pointer-events-none absolute inset-4 sm:inset-7 border border-[#C29B54]/40" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-4">
        <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#C29B54]">
          Milestone Birthday Celebration
        </p>

        <div class="relative w-40 h-52 sm:w-48 sm:h-60 p-1.5 border border-[#C29B54]/50 bg-[#2A2420]">
          <img
            :src="invitation.celebrant.photo_url"
            :alt="invitation.celebrant.full_name"
            class="w-full h-full object-cover"
          />
          <span class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 bg-[#C29B54] text-[#191614] text-[10px] font-bold uppercase tracking-[0.2em]">
            {{ invitation.celebrant.age_label }}
          </span>
        </div>

        <div class="space-y-1 pt-2">
          <h1 class="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF6EF]">
            {{ invitation.celebrant.full_name }}
          </h1>
          <p class="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#EBD9BE]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs border-y border-[#C29B54]/30 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.22em] text-[#EBD9BE]/75">Kepada Yth.</p>
          <p class="font-serif text-base sm:text-lg text-[#FAF6EF] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-3 px-7 py-3 bg-[#C29B54] text-[#191614] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#EBD9BE] transition-colors cursor-pointer"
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
        id="gm-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-8 flex items-center justify-center bg-[#FAF6EF]"
      >
        <div class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C29B54]/30" />

        <div class="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] p-2 border border-[#C29B54]/50 bg-[#E6DDD0]/45">
              <img :src="invitation.hero_photo_url" :alt="invitation.celebrant.full_name" class="w-full h-full object-cover" />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 bg-[#191614] text-[#EBD9BE] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-[#C29B54]/50">
                {{ invitation.celebrant.age_label }}
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-3 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#C29B54]">
              {{ invitation.birthday_headline }}
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#191614]">
              {{ invitation.celebrant.full_name }}
            </h1>
            <p class="font-serif italic text-base sm:text-lg text-[#4A372D]">
              “{{ invitation.celebrant.bio }}”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 border border-[#C29B54]/50 bg-[#EBD9BE]/35 text-xs sm:text-sm font-semibold text-[#191614]">
              <CalendarDays class="w-4 h-4 text-[#C29B54]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- OPENING & PROFILE -->
      <section id="gm-profile" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#E6DDD0]/55">
        <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center gm-reveal">
          <div class="md:col-span-5 flex justify-center">
            <div class="w-48 h-60 p-2 border border-[#C29B54]/45 bg-[#FAF6EF]">
              <img :src="invitation.celebrant.photo_url" :alt="invitation.celebrant.full_name" class="w-full h-full object-cover" />
            </div>
          </div>
          <div class="md:col-span-7 space-y-4 text-center md:text-left">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C29B54]">
              {{ invitation.celebrant.age_label }} • {{ invitation.celebrant.birth_date_label }}
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold">{{ invitation.celebrant.full_name }}</h2>
            <p class="text-sm sm:text-base leading-relaxed text-[#4A372D]">{{ invitation.opening_message }}</p>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="gm-events" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#191614] text-[#FAF6EF]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 gm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#C29B54]">Menuju Malam Perayaan</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-semibold">Jamuan &amp; Lokasi Acara</h2>

            <div v-if="invitation.sections.show_countdown" class="grid grid-cols-4 gap-3 max-w-lg mx-auto pt-4">
              <div v-for="item in countdown" :key="item.label" class="border border-[#C29B54]/35 py-4 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-semibold">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#C29B54] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="gm-reveal border border-[#C29B54]/40 bg-[#FAF6EF] text-[#191614] p-6 sm:p-9 space-y-5"
            >
              <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C29B54]">
                {{ ev.event_type_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-semibold">{{ ev.title }}</h3>
              <div class="space-y-2.5 text-sm text-[#4A372D]">
                <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#C29B54]" /><span>{{ ev.date_label }}</span></p>
                <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#C29B54]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4 h-4 text-[#C29B54] shrink-0 mt-0.5" />
                  <div>
                    <p class="font-semibold text-[#191614]">{{ ev.venue_name }}</p>
                    <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                  </div>
                </div>
                <p v-if="invitation.sections.show_dress_code && ev.dress_code" class="pt-1 text-xs font-semibold text-[#4A372D]">
                  Dress Code: {{ ev.dress_code }}
                </p>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#191614] text-[#FAF6EF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C29B54] hover:text-[#191614] transition-colors"
              >
                <span>Buka Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL PROGRAM -->
      <section v-if="invitation.sections.show_program && invitation.program.length" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#FAF6EF]">
        <div class="max-w-3xl mx-auto space-y-10">
          <div class="text-center space-y-2 gm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C29B54]">Program Acara</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold">Susunan Jamuan</h2>
          </div>

          <div class="divide-y divide-[#C29B54]/30 border-y border-[#C29B54]/30">
            <div v-for="item in invitation.program" :key="item.id" class="gm-reveal py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29B54]">{{ item.time_label }}</span>
              <h3 class="font-serif text-xl font-semibold text-[#191614]">{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="gm-gallery" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#E6DDD0]/55">
        <div class="max-w-5xl mx-auto space-y-10">
          <div class="text-center space-y-2 gm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C29B54]">Galeri</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold">Golden Memories</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="gm-reveal aspect-[4/5] p-1.5 border border-[#C29B54]/40 bg-[#FAF6EF] overflow-hidden cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="gm-rsvp" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#FAF6EF]">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 gm-reveal border border-[#C29B54]/45 bg-[#E6DDD0]/35 p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#C29B54]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-semibold mt-1">RSVP &amp; Ucapan</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full bg-white border border-[#C29B54]/45 px-4 py-3 text-sm focus:outline-none focus:border-[#191614]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="golden-moments" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full bg-white border border-[#C29B54]/45 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan doa & ucapan terbaik..."
                class="w-full bg-white border border-[#C29B54]/45 px-4 py-3 text-sm focus:outline-none focus:border-[#191614]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-semibold text-[#4A372D]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#191614] text-[#FAF6EF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C29B54] hover:text-[#191614] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 gm-reveal space-y-4">
            <h3 class="font-serif text-2xl font-semibold">Ucapan &amp; Doa ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="border border-[#C29B54]/35 bg-[#E6DDD0]/30 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 border border-[#C29B54]/40 text-[10px] font-semibold uppercase text-[#4A372D]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#4A372D]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-8 bg-[#191614] text-[#FAF6EF] text-center space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#C29B54]">Terima Kasih</p>
        <h2 class="font-serif text-3xl sm:text-5xl font-semibold">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-[#EBD9BE]/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs uppercase tracking-[0.24em] text-[#C29B54]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF6EF]/45">
          SVARA BAHAGIA • Golden Moments
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#FAF6EF]/95 backdrop-blur-md border border-[#C29B54]/50 shadow-xl"
        aria-label="Navigasi Undangan Milestone"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#E6DDD0] cursor-pointer" @click="scrollToSection('gm-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#E6DDD0] cursor-pointer" @click="scrollToSection('gm-profile')">
          <User class="w-4 h-4" /><span>Profil</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#E6DDD0] cursor-pointer" @click="scrollToSection('gm-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#E6DDD0] cursor-pointer" @click="scrollToSection('gm-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#E6DDD0] cursor-pointer" @click="scrollToSection('gm-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#C29B54]/40 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 bg-[#191614] text-[#EBD9BE] flex items-center justify-center shrink-0 cursor-pointer"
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
          class="fixed inset-0 z-50 bg-[#191614]/94 backdrop-blur-md flex items-center justify-center p-4"
          @click.self="lightboxIndex = null"
        >
          <button type="button" class="absolute top-5 right-5 w-10 h-10 border border-white/25 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = null">
            <X class="w-5 h-5" />
          </button>
          <button type="button" class="absolute left-4 w-10 h-10 border border-white/25 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = (lightboxIndex - 1 + invitation.gallery.length) % invitation.gallery.length">
            <ChevronLeft class="w-5 h-5" />
          </button>
          <div class="max-w-3xl text-center space-y-3">
            <img :src="invitation.gallery[lightboxIndex].photo_url" :alt="invitation.gallery[lightboxIndex].caption" class="max-h-[76vh] mx-auto object-contain" />
            <p class="text-sm text-white/90">{{ invitation.gallery[lightboxIndex].caption }}</p>
          </div>
          <button type="button" class="absolute right-4 w-10 h-10 border border-white/25 text-white flex items-center justify-center cursor-pointer" @click="lightboxIndex = (lightboxIndex + 1) % invitation.gallery.length">
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </Teleport>
    </main>
  </div>
</template>
