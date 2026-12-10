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
  ExternalLink,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquareHeart,
  Send,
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
    gsap.utils.toArray<HTMLElement>('.bol-reveal').forEach((el) => {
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
  <div class="min-h-screen bg-[#FAF6EF] text-[#334029] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-[#FAF6EF] flex items-center justify-center px-5 py-6"
    >
      <div class="pointer-events-none absolute inset-4 sm:inset-7 border border-[#7D8F69]/35" />
      <div class="pointer-events-none absolute inset-5 sm:inset-8 border border-[#C49A45]/30" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-4">
        <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A45]">
          {{ invitation.headline }}
        </p>

        <div class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-t-full p-1.5 border border-[#7D8F69]/45 bg-[#F0EAD8]/70">
          <img :src="invitation.hero_photo_url" :alt="babyNamesDisplay" class="w-full h-full object-cover rounded-t-full" />
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-semibold text-[#334029]">
            {{ babyNamesDisplay }}
          </h1>
          <p class="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#7D8F69]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs border-y border-[#7D8F69]/30 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.22em] text-[#7D8F69]">Kepada Yth.</p>
          <p class="font-serif text-base sm:text-lg font-semibold text-[#334029] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-3 px-7 py-3 bg-[#334029] text-[#FAF6EF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#7D8F69] transition-colors cursor-pointer"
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
        id="bol-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-8 flex items-center justify-center bg-[#FAF6EF]"
      >
        <div class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#7D8F69]/25" />

        <div class="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-t-full p-2 border border-[#7D8F69]/45 bg-[#F0EAD8]/55">
              <img :src="invitation.hero_photo_url" :alt="babyNamesDisplay" class="w-full h-full object-cover rounded-t-full" />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 bg-[#334029] text-[#FAF6EF] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-[#C49A45]/45">
                Barakah of Life
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-3 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">
              {{ invitation.headline }}
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#334029]">
              {{ babyNamesDisplay }}
            </h1>
            <p class="font-serif italic text-base sm:text-lg text-[#7D8F69]">
              “A Little Blessing, A Lifetime of Love”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 border border-[#7D8F69]/35 bg-[#F0EAD8]/60 text-xs sm:text-sm font-semibold text-[#334029]">
              <CalendarDays class="w-4 h-4 text-[#C49A45]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ISLAMIC OPENING & DOA -->
      <section class="py-20 sm:py-24 px-4 sm:px-8 bg-[#F0EAD8]/60">
        <div class="max-w-3xl mx-auto text-center space-y-6 bol-reveal">
          <template v-if="invitation.sections.show_islamic_content">
            <p v-if="invitation.islamic.show_basmalah" dir="rtl" class="font-serif text-2xl sm:text-3xl text-[#334029]">
              {{ invitation.islamic.basmalah_arabic }}
            </p>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#7D8F69]">
              {{ invitation.islamic.salam_pembuka }}
            </p>
          </template>
          <p class="text-sm sm:text-base leading-relaxed text-[#334029]">{{ invitation.opening_message }}</p>
          <div
            v-if="invitation.sections.show_islamic_content && invitation.islamic.show_doa"
            class="border border-[#7D8F69]/35 bg-[#FAF6EF] p-6 sm:p-8 space-y-3"
          >
            <p dir="rtl" class="font-serif text-xl sm:text-2xl text-[#334029]">{{ invitation.islamic.doa_arabic }}</p>
            <p class="font-serif italic text-sm sm:text-base text-[#7D8F69]">{{ invitation.islamic.doa_translation }}</p>
            <p v-if="invitation.islamic.doa_reference" class="text-xs font-semibold uppercase tracking-widest text-[#C49A45]">
              — {{ invitation.islamic.doa_reference }}
            </p>
          </div>
        </div>
      </section>

      <!-- BABY & PARENT PROFILE -->
      <section id="bol-baby" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#FAF6EF]">
        <div class="max-w-4xl mx-auto space-y-10">
          <div class="text-center space-y-2 bol-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">Buah Hati Kami</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold">Profil Bayi &amp; Orang Tua</h2>
          </div>

          <div class="grid grid-cols-1 gap-8" :class="invitation.babies.length > 1 ? 'md:grid-cols-2' : 'max-w-xl mx-auto'">
            <article
              v-for="baby in invitation.babies"
              :key="baby.id"
              class="bol-reveal border border-[#7D8F69]/35 bg-[#F0EAD8]/40 p-6 sm:p-8 text-center space-y-4"
            >
              <div v-if="baby.photo_url" class="w-40 h-48 mx-auto rounded-t-full p-1.5 border border-[#7D8F69]/40 bg-[#FAF6EF]">
                <img :src="baby.photo_url" :alt="baby.full_name" class="w-full h-full object-cover rounded-t-full" />
              </div>
              <span v-if="invitation.sections.show_gender && baby.gender_label" class="inline-block px-3 py-0.5 border border-[#C49A45]/50 text-xs font-semibold text-[#334029]">
                {{ baby.gender_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-semibold">{{ baby.full_name }}</h3>
              <p class="text-xs sm:text-sm text-[#7D8F69]">
                Lahir: <strong class="text-[#334029]">{{ baby.birth_date_label }}</strong>
                <template v-if="invitation.sections.show_birth_place && baby.birth_place_label"> di {{ baby.birth_place_label }}</template>
              </p>
              <p v-if="baby.meaning_note" class="text-xs sm:text-sm italic text-[#7D8F69]">“{{ baby.meaning_note }}”</p>
            </article>
          </div>

          <div class="bol-reveal max-w-xl mx-auto border border-[#7D8F69]/30 bg-[#F0EAD8]/35 p-5 text-center space-y-1">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C49A45]">Orang Tua</p>
            <p class="font-serif text-lg font-semibold text-[#334029]">
              {{ invitation.parents.father_name }} &amp; {{ invitation.parents.mother_name }}
            </p>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="bol-events" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#334029] text-[#FAF6EF]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 bol-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A45]">Menuju Hari Tasyakuran</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-semibold">Detail Acara Aqiqah</h2>

            <div v-if="invitation.sections.show_countdown" class="grid grid-cols-4 gap-3 max-w-lg mx-auto pt-4">
              <div v-for="item in countdown" :key="item.label" class="border border-[#C49A45]/40 py-4 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-semibold">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#C49A45] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="bol-reveal border border-[#C49A45]/40 bg-[#FAF6EF] text-[#334029] p-6 sm:p-9 space-y-5"
            >
              <h3 class="font-serif text-2xl sm:text-3xl font-semibold">{{ ev.title }}</h3>
              <div class="space-y-2.5 text-sm text-[#7D8F69]">
                <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#C49A45]" /><span>{{ ev.date_label }}</span></p>
                <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#C49A45]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4 h-4 text-[#C49A45] shrink-0 mt-0.5" />
                  <div>
                    <p class="font-semibold text-[#334029]">{{ ev.venue_name }}</p>
                    <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                  </div>
                </div>
              </div>
              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#334029] text-[#FAF6EF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#7D8F69] transition-colors"
              >
                <span>Petunjuk Lokasi Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL PROGRAM -->
      <section v-if="invitation.sections.show_program && invitation.program.length" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#FAF6EF]">
        <div class="max-w-3xl mx-auto space-y-8">
          <div class="text-center space-y-2 bol-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">Susunan Acara</p>
            <h2 class="font-serif text-3xl font-semibold">Rangkaian Aqiqah</h2>
          </div>
          <div class="divide-y divide-[#7D8F69]/25 border-y border-[#7D8F69]/25">
            <div v-for="item in invitation.program" :key="item.id" class="bol-reveal py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49A45]">{{ item.time_label }}</span>
              <h3 class="font-serif text-lg font-semibold">{{ item.title }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="bol-gallery" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#F0EAD8]/55">
        <div class="max-w-4xl mx-auto space-y-10">
          <div class="text-center space-y-2 bol-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">Galeri</p>
            <h2 class="font-serif text-3xl font-semibold">Potret Buah Hati</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="bol-reveal aspect-[4/5] p-1.5 border border-[#7D8F69]/35 bg-[#FAF6EF] overflow-hidden cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="bol-rsvp" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#FAF6EF]">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 bol-reveal border border-[#7D8F69]/35 bg-[#F0EAD8]/35 p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#C49A45]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-semibold mt-1">RSVP &amp; Doa</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full bg-white border border-[#7D8F69]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#C49A45]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="barakah-of-life" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full bg-white border border-[#7D8F69]/35 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan doa terbaik..."
                class="w-full bg-white border border-[#7D8F69]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#C49A45]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-semibold text-[#334029]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#334029] text-[#FAF6EF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#7D8F69] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 bol-reveal space-y-4">
            <h3 class="font-serif text-2xl font-semibold">Doa &amp; Ucapan ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="border border-[#7D8F69]/25 bg-[#F0EAD8]/30 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 border border-[#C49A45]/45 text-[10px] font-semibold uppercase">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#7D8F69]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-8 bg-[#334029] text-[#FAF6EF] text-center space-y-4">
        <p v-if="invitation.sections.show_islamic_content" class="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49A45]">
          {{ invitation.islamic.salam_penutup }}
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-semibold">{{ babyNamesDisplay }}</h2>
        <p class="text-sm sm:text-base text-[#FAF6EF]/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs font-semibold text-[#C49A45]">{{ invitation.closing.family_signature }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF6EF]/45">
          SVARA BAHAGIA • Barakah of Life
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#FAF6EF]/95 backdrop-blur-md border border-[#7D8F69]/45 shadow-xl"
        aria-label="Navigasi Undangan Aqiqah"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#F0EAD8] cursor-pointer" @click="scrollToSection('bol-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#F0EAD8] cursor-pointer" @click="scrollToSection('bol-baby')">
          <Baby class="w-4 h-4" /><span>Bayi</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#F0EAD8] cursor-pointer" @click="scrollToSection('bol-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#F0EAD8] cursor-pointer" @click="scrollToSection('bol-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#F0EAD8] cursor-pointer" @click="scrollToSection('bol-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#7D8F69]/35 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 bg-[#334029] text-[#FAF6EF] flex items-center justify-center shrink-0 cursor-pointer"
          :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
          @click="emit('toggleMusic')"
        >
          <Volume2 v-if="isPlaying" class="w-4 h-4 text-[#C49A45]" />
          <VolumeX v-else class="w-4 h-4" />
        </button>
      </nav>

      <!-- LIGHTBOX -->
      <Teleport to="body">
        <div
          v-if="lightboxIndex !== null && invitation.gallery[lightboxIndex]"
          class="fixed inset-0 z-50 bg-[#334029]/94 backdrop-blur-md flex items-center justify-center p-4"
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
