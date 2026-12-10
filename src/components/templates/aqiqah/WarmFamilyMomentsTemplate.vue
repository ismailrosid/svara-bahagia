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
  rsvpFeedback.value = 'Terima kasih! Konfirmasi dan doa keluarga Anda telah tercatat.'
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
    gsap.utils.toArray<HTMLElement>('.wfm-reveal').forEach((el) => {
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
  <div class="min-h-screen bg-[#FAF5EC] text-[#433027] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F3E7D7] via-[#FAF5EC] to-[#EFE1CE] flex items-center justify-center px-4 py-6"
    >
      <div class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] border-2 border-[#B65D3B]/30" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">
          {{ invitation.headline }}
        </p>

        <div class="relative w-36 h-44 sm:w-44 sm:h-52 rounded-2xl p-1.5 bg-gradient-to-b from-[#B65D3B]/50 via-[#FAF5EC] to-[#6B7A58]/40 shadow-lg">
          <img :src="invitation.hero_photo_url" :alt="babyNamesDisplay" class="w-full h-full object-cover rounded-xl" />
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-[#433027]">
            {{ babyNamesDisplay }}
          </h1>
          <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#6D5549]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-[#FAF5EC]/92 border border-[#B65D3B]/30 px-4 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#6D5549]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p class="font-serif text-base sm:text-lg font-semibold text-[#433027] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-lg hover:bg-[#433027] transition-colors cursor-pointer"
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
        id="wfm-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#FAF5EC] to-[#F3E7D7]"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-[24px] p-2 bg-gradient-to-b from-[#B65D3B]/45 via-[#FAF5EC] to-[#6B7A58]/40 shadow-xl">
              <img :src="invitation.hero_photo_url" :alt="babyNamesDisplay" class="w-full h-full object-cover rounded-[18px]" />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#433027] text-[#FAF5EC] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em]">
                Warm Family Moments
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#B65D3B]">
              {{ invitation.headline }}
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#433027]">
              {{ babyNamesDisplay }}
            </h1>
            <p class="font-serif italic text-base sm:text-xl text-[#6D5549]">
              “A Little Blessing, A Lifetime of Love”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E7D7] border border-[#B65D3B]/35 text-xs sm:text-sm font-semibold text-[#433027]">
              <CalendarDays class="w-4 h-4 text-[#B65D3B]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ISLAMIC OPENING & DOA -->
      <section class="py-20 sm:py-24 px-4 sm:px-6 bg-[#F3E7D7]/75">
        <div class="max-w-3xl mx-auto text-center space-y-6 wfm-reveal">
          <template v-if="invitation.sections.show_islamic_content">
            <p v-if="invitation.islamic.show_basmalah" dir="rtl" class="font-serif text-2xl sm:text-3xl text-[#433027]">
              {{ invitation.islamic.basmalah_arabic }}
            </p>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#B65D3B]">
              {{ invitation.islamic.salam_pembuka }}
            </p>
          </template>
          <p class="text-sm sm:text-base leading-relaxed text-[#6D5549]">{{ invitation.opening_message }}</p>
          <div
            v-if="invitation.sections.show_islamic_content && invitation.islamic.show_doa"
            class="rounded-2xl bg-[#FAF5EC] border border-[#B65D3B]/30 p-6 sm:p-8 space-y-3"
          >
            <p dir="rtl" class="font-serif text-xl sm:text-2xl text-[#433027]">{{ invitation.islamic.doa_arabic }}</p>
            <p class="font-serif italic text-sm sm:text-base text-[#6D5549]">{{ invitation.islamic.doa_translation }}</p>
          </div>
        </div>
      </section>

      <!-- BABY / TWINS PROFILE -->
      <section id="wfm-baby" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FAF5EC]">
        <div class="max-w-5xl mx-auto space-y-10">
          <div class="text-center space-y-2 wfm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">Anugerah Keluarga</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold">Profil Buah Hati</h2>
          </div>

          <div class="grid grid-cols-1 gap-8" :class="invitation.babies.length > 1 ? 'md:grid-cols-2' : 'max-w-xl mx-auto'">
            <article
              v-for="baby in invitation.babies"
              :key="baby.id"
              class="wfm-reveal rounded-[26px] bg-[#F3E7D7]/70 border border-[#B65D3B]/30 p-6 sm:p-8 text-center space-y-4"
            >
              <div v-if="baby.photo_url" class="w-36 h-36 mx-auto rounded-full p-1.5 bg-white shadow-md">
                <img :src="baby.photo_url" :alt="baby.full_name" class="w-full h-full object-cover rounded-full" />
              </div>
              <span v-if="invitation.sections.show_gender && baby.gender_label" class="inline-block px-3.5 py-1 rounded-full bg-[#F3E7D7] border border-[#B65D3B]/30 text-xs font-semibold text-[#B65D3B]">
                {{ baby.gender_label }}
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold">{{ baby.full_name }}</h3>
              <p class="text-xs sm:text-sm text-[#6D5549]">
                Lahir: <strong class="text-[#433027]">{{ baby.birth_date_label }}</strong>
                <template v-if="invitation.sections.show_birth_place && baby.birth_place_label"> di {{ baby.birth_place_label }}</template>
              </p>
              <p v-if="baby.meaning_note" class="text-xs sm:text-sm italic text-[#6D5549]">“{{ baby.meaning_note }}”</p>
            </article>
          </div>

          <div class="wfm-reveal max-w-xl mx-auto rounded-2xl bg-[#F3E7D7]/60 border border-[#B65D3B]/25 p-5 text-center space-y-1">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B65D3B]">Orang Tua Berbahagia</p>
            <p class="font-serif text-lg font-bold text-[#433027]">
              {{ invitation.parents.father_name }} &amp; {{ invitation.parents.mother_name }}
            </p>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="wfm-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#6B7A58] text-[#FAF5EC]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 wfm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#F3E7D7]">Menuju Hari Syukuran</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold">Jadwal &amp; Lokasi Acara</h2>

            <div v-if="invitation.sections.show_countdown" class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
              <div v-for="item in countdown" :key="item.label" class="rounded-2xl bg-[#FAF5EC]/12 border border-[#FAF5EC]/25 py-3.5 sm:py-5 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-bold">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#F3E7D7] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="wfm-reveal rounded-[26px] bg-[#FAF5EC] text-[#433027] border border-[#B65D3B]/35 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div class="space-y-3.5">
                <h3 class="font-serif text-2xl font-bold">{{ ev.title }}</h3>
                <div class="space-y-2 text-sm text-[#6D5549]">
                  <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#B65D3B]" /><span>{{ ev.date_label }}</span></p>
                  <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#B65D3B]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                  <div class="flex items-start gap-2.5">
                    <MapPin class="w-4 h-4 text-[#B65D3B] shrink-0 mt-0.5" />
                    <div>
                      <p class="font-semibold text-[#433027]">{{ ev.venue_name }}</p>
                      <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs font-semibold uppercase tracking-wider hover:bg-[#433027] transition-colors"
              >
                <span>Petunjuk Lokasi Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="wfm-gallery" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#FAF5EC]">
        <div class="max-w-4xl mx-auto space-y-10">
          <div class="text-center space-y-2 wfm-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">Galeri Foto</p>
            <h2 class="font-serif text-3xl font-bold">Kehangatan Keluarga</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="wfm-reveal aspect-square rounded-2xl overflow-hidden border border-[#B65D3B]/30 cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="wfm-rsvp" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#F3E7D7]/75">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 wfm-reveal rounded-[26px] bg-[#FAF5EC] border border-[#B65D3B]/35 p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#B65D3B]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-bold mt-1">RSVP &amp; Doa Restu</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap / perwakilan keluarga"
                class="w-full rounded-2xl bg-white border border-[#B65D3B]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#B65D3B]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="warm-family-moments" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#B65D3B]/35 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan doa terbaik..."
                class="w-full rounded-2xl bg-white border border-[#B65D3B]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#B65D3B]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-medium text-[#6B7A58]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs font-semibold uppercase tracking-wider hover:bg-[#433027] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 wfm-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold">Doa &amp; Ucapan ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#FAF5EC] border border-[#B65D3B]/25 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-[#F3E7D7] text-[#B65D3B]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#6D5549]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#433027] text-[#FAF5EC] text-center space-y-4">
        <p v-if="invitation.sections.show_islamic_content" class="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3E7D7]">
          {{ invitation.islamic.salam_penutup }}
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold">{{ babyNamesDisplay }}</h2>
        <p class="text-sm sm:text-base text-[#FAF5EC]/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs font-semibold text-[#F3E7D7]">{{ invitation.closing.family_signature }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF5EC]/45">
          SVARA BAHAGIA • Warm Family Moments
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF5EC]/92 backdrop-blur-md border border-[#B65D3B]/40 shadow-xl"
        aria-label="Navigasi Undangan Aqiqah"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold hover:bg-[#F3E7D7] cursor-pointer" @click="scrollToSection('wfm-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold hover:bg-[#F3E7D7] cursor-pointer" @click="scrollToSection('wfm-baby')">
          <Baby class="w-4 h-4" /><span>Bayi</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold hover:bg-[#F3E7D7] cursor-pointer" @click="scrollToSection('wfm-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold hover:bg-[#F3E7D7] cursor-pointer" @click="scrollToSection('wfm-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold hover:bg-[#F3E7D7] cursor-pointer" @click="scrollToSection('wfm-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#B65D3B]/35 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 rounded-full bg-[#B65D3B] text-[#FAF5EC] flex items-center justify-center shrink-0 cursor-pointer"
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
          class="fixed inset-0 z-50 bg-[#433027]/92 backdrop-blur-md flex items-center justify-center p-4"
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
