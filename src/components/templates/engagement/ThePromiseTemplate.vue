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
  Heart,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquareHeart,
  Send,
  Users,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { EngagementInvitationData } from '@/types/engagement'
import type { RsvpWishItem } from '@/types/invitation'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps<{
  invitation: EngagementInvitationData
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

// Countdown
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

// RSVP form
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
    gsap.utils.toArray<HTMLElement>('.promise-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 22, opacity: 0 },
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
  <div class="min-h-screen bg-[#FAF6EF] text-[#2F2725] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F4EAE0] via-[#FAF6EF] to-[#EFE2D5] flex items-center justify-center px-4 py-6"
    >
      <!-- Fine Luxury Gold Border -->
      <div class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[26px] border border-[#B89352]/40" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#B89352]">
          Engagement Invitation
        </p>

        <div class="relative w-36 h-44 sm:w-44 sm:h-56 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#D9A7AD]/60 via-[#FAF6EF] to-[#B89352]/45 shadow-[0_20px_50px_-18px_rgba(47,39,37,0.22)]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover rounded-t-full rounded-b-xl"
          />
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-[#2F2725]">
            {{ invitation.bride.nickname }}
            <span class="italic font-normal text-[#B89352]">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#7B6B65]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-[#FAF6EF]/90 border border-[#B89352]/35 px-4 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#7B6B65]">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p class="font-serif text-base sm:text-lg font-semibold text-[#2F2725] mt-0.5 truncate">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#2F2725] text-[#FAF6EF] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-lg hover:bg-[#B89352] transition-colors cursor-pointer"
          @click="handleOpen"
        >
          <span>Open Invitation</span>
          <ArrowRight class="w-4 h-4 text-[#EBD9BE] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>

    <!-- MAIN INVITATION -->
    <main v-else ref="mainRef" class="pb-24">
      <!-- HERO -->
      <section
        id="promise-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#FAF6EF] to-[#F4EAE0]/60"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-t-full rounded-b-[24px] p-2 bg-gradient-to-b from-[#B89352]/50 via-[#FAF6EF] to-[#D9A7AD]/45 shadow-xl">
              <img
                :src="invitation.hero_photo_url"
                :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
                class="w-full h-full object-cover rounded-t-full rounded-b-[18px]"
              />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#2F2725] text-[#FAF6EF] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#B89352]/50 flex items-center gap-1.5">
                <Heart class="w-3 h-3 text-[#D9A7AD]" />
                <span>The Promise • Engagement</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Engagement Celebration
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#2F2725]">
              {{ invitation.bride.nickname }}
              <span class="italic font-normal text-[#B89352]">&amp;</span>
              {{ invitation.groom.nickname }}
            </h1>
            <p class="font-serif italic text-base sm:text-xl text-[#7B6B65]">
              “{{ invitation.hero_tagline }}”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBD9BE]/45 border border-[#B89352]/40 text-xs sm:text-sm font-semibold text-[#2F2725]">
              <CalendarDays class="w-4 h-4 text-[#B89352]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- OPENING MESSAGE -->
      <section class="py-20 sm:py-24 px-4 sm:px-6 bg-[#F4EAE0]/65">
        <div class="max-w-3xl mx-auto text-center space-y-5 promise-reveal">
          <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89352]">
            Salam Hangat
          </p>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#2F2725]">
            Awal Janji Bersama
          </h2>
          <p class="text-sm sm:text-base leading-relaxed text-[#7B6B65]">
            {{ invitation.opening_message }}
          </p>
        </div>
      </section>

      <!-- COUPLE PROFILES -->
      <section id="promise-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6EF]">
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="text-center space-y-2 promise-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Calon Mempelai
            </p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#2F2725]">
              Dua Hati &amp; Dua Keluarga
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <article
              v-for="(person, role) in { 'Calon Mempelai Wanita': invitation.bride, 'Calon Mempelai Pria': invitation.groom }"
              :key="role"
              class="promise-reveal rounded-[28px] bg-[#F4EAE0]/65 border border-[#B89352]/35 p-6 sm:p-8 flex flex-col items-center text-center"
            >
              <div class="w-44 h-56 sm:w-52 sm:h-64 rounded-t-full rounded-b-2xl p-1.5 bg-gradient-to-b from-[#D9A7AD]/60 to-[#B89352]/40 mb-5">
                <img :src="person.photo_url" :alt="person.full_name" class="w-full h-full object-cover rounded-t-full rounded-b-xl" />
              </div>
              <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89352]">
                {{ role }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2F2725] mt-1">
                {{ person.full_name }}
              </h3>
              <p class="text-xs sm:text-sm text-[#7B6B65] mt-2.5 leading-relaxed">
                {{ person.child_order }}<br />
                <strong class="text-[#2F2725]">{{ person.father_name }}</strong> &amp;
                <strong class="text-[#2F2725]">{{ person.mother_name }}</strong>
              </p>
              <p class="text-xs sm:text-sm italic text-[#7B6B65] mt-3 max-w-xs">
                “{{ person.bio }}”
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="promise-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#2F2725] text-[#FAF6EF]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 promise-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#EBD9BE]">
              Menuju Hari Pertunangan
            </p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6EF]">
              Detail Acara Lamaran
            </h2>

            <div
              v-if="invitation.sections.show_countdown"
              class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4"
            >
              <div
                v-for="item in countdown"
                :key="item.label"
                class="rounded-2xl bg-[#FAF6EF]/10 border border-[#B89352]/40 py-3.5 sm:py-5 px-2"
              >
                <p class="font-serif text-2xl sm:text-4xl font-bold text-[#FAF6EF]">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#EBD9BE] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="promise-reveal rounded-[28px] bg-[#FAF6EF] text-[#2F2725] border border-[#B89352]/45 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div class="space-y-3.5">
                <span class="inline-block px-3.5 py-1 rounded-full bg-[#F4EAE0] text-[#B89352] text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Agenda Pertunangan
                </span>
                <h3 class="font-serif text-2xl font-bold text-[#2F2725]">{{ ev.title }}</h3>
                <div class="space-y-2 text-sm text-[#7B6B65]">
                  <p class="flex items-center gap-2.5">
                    <Calendar class="w-4 h-4 text-[#B89352] shrink-0" />
                    <span>{{ ev.date_label }}</span>
                  </p>
                  <p class="flex items-center gap-2.5">
                    <Clock class="w-4 h-4 text-[#B89352] shrink-0" />
                    <span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span>
                  </p>
                  <div class="flex items-start gap-2.5">
                    <MapPin class="w-4 h-4 text-[#B89352] shrink-0 mt-0.5" />
                    <div>
                      <p class="font-semibold text-[#2F2725]">{{ ev.venue_name }}</p>
                      <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#2F2725] text-[#FAF6EF] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#B89352] transition-colors"
              >
                <span>Buka Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL STORY -->
      <section
        v-if="invitation.sections.show_story && invitation.stories.length"
        class="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EAE0]/65"
      >
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="text-center space-y-2 promise-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Cerita Kami
            </p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#2F2725]">
              Perjalanan Menuju Lamaran
            </h2>
          </div>

          <div class="space-y-6">
            <article
              v-for="story in invitation.stories"
              :key="story.id"
              class="promise-reveal rounded-[28px] bg-[#FAF6EF] border border-[#B89352]/30 overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <div v-if="story.photo_url" class="md:col-span-5 h-56 md:h-auto overflow-hidden">
                <img :src="story.photo_url" :alt="story.title" class="w-full h-full object-cover" />
              </div>
              <div class="p-6 sm:p-9 flex flex-col justify-center space-y-2" :class="story.photo_url ? 'md:col-span-7' : 'md:col-span-12'">
                <span class="text-xs font-semibold uppercase tracking-[0.22em] text-[#B89352]">{{ story.date_label }}</span>
                <h3 class="font-serif text-2xl font-bold text-[#2F2725]">{{ story.title }}</h3>
                <p class="text-sm sm:text-base text-[#7B6B65] leading-relaxed">{{ story.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section
        v-if="invitation.sections.show_gallery && invitation.gallery.length"
        id="promise-gallery"
        class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF6EF]"
      >
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="text-center space-y-2 promise-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Galeri Foto
            </p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#2F2725]">
              Momen Pertunangan
            </h2>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="promise-reveal group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#B89352]/30 cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section
        v-if="invitation.sections.show_rsvp"
        id="promise-rsvp"
        class="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EAE0]/65"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 promise-reveal rounded-[28px] bg-[#FAF6EF] border border-[#B89352]/35 p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#B89352]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-bold text-[#2F2725] mt-1">RSVP &amp; Ucapan</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full rounded-2xl bg-white border border-[#B89352]/35 px-4 py-3 text-sm text-[#2F2725] focus:outline-none focus:border-[#B89352]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="the-promise" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#B89352]/35 px-4 py-3 text-sm text-[#2F2725] focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan ucapan & doa untuk pertunangan..."
                class="w-full rounded-2xl bg-white border border-[#B89352]/35 px-4 py-3 text-sm text-[#2F2725] focus:outline-none focus:border-[#B89352]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-medium text-[#B89352]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#2F2725] text-[#FAF6EF] text-xs font-semibold uppercase tracking-wider hover:bg-[#B89352] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 promise-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold text-[#2F2725]">
              Ucapan &amp; Doa ({{ invitation.initial_wishes.length }})
            </h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#FAF6EF] border border-[#B89352]/30 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm text-[#2F2725]">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-[#EBD9BE]/60 text-[#2F2725]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#7B6B65]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#2F2725] text-[#FAF6EF] text-center space-y-5">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#EBD9BE]">Terima Kasih</p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-[#FAF6EF]/85 max-w-xl mx-auto leading-relaxed">
          {{ invitation.closing.message }}
        </p>
        <p class="text-xs uppercase tracking-[0.22em] text-[#B89352]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF6EF]/50">
          SVARA BAHAGIA • Engagement Collection
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF6EF]/92 backdrop-blur-md border border-[#B89352]/40 shadow-xl"
        aria-label="Navigasi Undangan Pertunangan"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2F2725] hover:bg-[#F4EAE0] cursor-pointer" @click="scrollToSection('promise-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2F2725] hover:bg-[#F4EAE0] cursor-pointer" @click="scrollToSection('promise-couple')">
          <Users class="w-4 h-4" /><span>Pasangan</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2F2725] hover:bg-[#F4EAE0] cursor-pointer" @click="scrollToSection('promise-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2F2725] hover:bg-[#F4EAE0] cursor-pointer" @click="scrollToSection('promise-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2F2725] hover:bg-[#F4EAE0] cursor-pointer" @click="scrollToSection('promise-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#B89352]/35 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-[#2F2725] text-[#FAF6EF] flex items-center justify-center shrink-0 cursor-pointer"
          :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
          @click="emit('toggleMusic')"
        >
          <Volume2 v-if="isPlaying" class="w-4 h-4 text-[#EBD9BE]" />
          <VolumeX v-else class="w-4 h-4" />
        </button>
      </nav>

      <!-- LIGHTBOX -->
      <Teleport to="body">
        <div
          v-if="lightboxIndex !== null && invitation.gallery[lightboxIndex]"
          class="fixed inset-0 z-50 bg-[#2F2725]/92 backdrop-blur-md flex items-center justify-center p-4"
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
