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
  rsvpFeedback.value = 'Terima kasih! Konfirmasi kehadiran keluarga Anda telah tercatat.'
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
    gsap.utils.toArray<HTMLElement>('.fg-reveal').forEach((el) => {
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
  <div class="min-h-screen bg-[#FAF5EC] text-[#3B2B23] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F2E7D6] via-[#FAF5EC] to-[#EFE2CE] flex items-center justify-center px-4 py-6"
    >
      <!-- Subtle Traditional Outer Border -->
      <div class="pointer-events-none absolute inset-3 sm:inset-6 rounded-[24px] border-2 border-[#B65D3B]/30" />
      <div class="pointer-events-none absolute inset-4 sm:inset-8 rounded-[20px] border border-[#C49A45]/35" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">
          Pertemuan Keluarga &amp; Lamaran
        </p>

        <div class="relative w-36 h-44 sm:w-44 sm:h-52 rounded-2xl p-1.5 bg-gradient-to-b from-[#B65D3B]/55 via-[#FAF5EC] to-[#5D7052]/45 shadow-lg">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover rounded-xl"
          />
        </div>

        <div class="space-y-1">
          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-[#3B2B23]">
            {{ invitation.bride.nickname }}
            <span class="italic font-normal text-[#B65D3B]">&amp;</span>
            {{ invitation.groom.nickname }}
          </h1>
          <p class="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#5C4332]">
            {{ invitation.event_date_display }}
          </p>
        </div>

        <div class="w-full max-w-xs rounded-2xl bg-[#FAF5EC]/92 border border-[#B65D3B]/30 px-4 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.2em] text-[#5C4332]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p class="font-serif text-base sm:text-lg font-semibold text-[#3B2B23] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-lg hover:bg-[#3B2B23] transition-colors cursor-pointer"
          @click="handleOpen"
        >
          <span>Buka Undangan</span>
          <ArrowRight class="w-4 h-4 text-[#FAF5EC] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>

    <!-- MAIN INVITATION -->
    <main v-else ref="mainRef" class="pb-24">
      <!-- HERO -->
      <section
        id="fg-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-[#FAF5EC] to-[#F2E7D6]"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-[24px] p-2 bg-gradient-to-b from-[#B65D3B]/45 via-[#FAF5EC] to-[#5D7052]/40 shadow-xl">
              <img
                :src="invitation.hero_photo_url"
                :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
                class="w-full h-full object-cover rounded-[18px]"
              />
              <div class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#3B2B23] text-[#FAF5EC] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] border border-[#C49A45]/50">
                Family Gathering • Lamaran
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 text-center lg:text-left space-y-2.5 sm:space-y-4 pt-2 lg:pt-0">
            <p class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">
              Silaturahmi Dua Keluarga
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#3B2B23]">
              {{ invitation.bride.nickname }}
              <span class="italic font-normal text-[#B65D3B]">&amp;</span>
              {{ invitation.groom.nickname }}
            </h1>
            <p class="font-serif italic text-base sm:text-xl text-[#5C4332]">
              “{{ invitation.hero_tagline }}”
            </p>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2E7D6] border border-[#B65D3B]/35 text-xs sm:text-sm font-semibold text-[#3B2B23]">
              <CalendarDays class="w-4 h-4 text-[#B65D3B]" />
              <span>{{ invitation.event_date_display }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- OPENING MESSAGE -->
      <section class="py-20 sm:py-24 px-4 sm:px-6 bg-[#F2E7D6]/75">
        <div class="max-w-3xl mx-auto text-center space-y-5 fg-reveal">
          <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">Sambutan Keluarga</p>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2B23]">Hangatnya Kebersamaan</h2>
          <p class="text-sm sm:text-base leading-relaxed text-[#5C4332]">{{ invitation.opening_message }}</p>
        </div>
      </section>

      <!-- COUPLE PROFILES -->
      <section id="fg-couple" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF5EC]">
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="text-center space-y-2 fg-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">Putra &amp; Putri Kami</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#3B2B23]">Calon Mempelai</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <article
              v-for="(person, role) in { 'Calon Mempelai Wanita': invitation.bride, 'Calon Mempelai Pria': invitation.groom }"
              :key="role"
              class="fg-reveal rounded-[26px] bg-[#F2E7D6]/70 border border-[#B65D3B]/30 p-6 sm:p-8 flex flex-col items-center text-center"
            >
              <div class="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl p-1.5 bg-gradient-to-b from-[#B65D3B]/45 to-[#5D7052]/40 mb-5">
                <img :src="person.photo_url" :alt="person.full_name" class="w-full h-full object-cover rounded-xl" />
              </div>
              <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B65D3B]">{{ role }}</span>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3B2B23] mt-1">{{ person.full_name }}</h3>
              <p class="text-xs sm:text-sm text-[#5C4332] mt-2.5 leading-relaxed">
                {{ person.child_order }}<br />
                <strong class="text-[#3B2B23]">{{ person.father_name }}</strong> &amp;
                <strong class="text-[#3B2B23]">{{ person.mother_name }}</strong>
              </p>
              <p class="text-xs sm:text-sm italic text-[#5C4332] mt-3 max-w-xs">“{{ person.bio }}”</p>
            </article>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="fg-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#5D7052] text-[#FAF5EC]">
        <div class="max-w-5xl mx-auto space-y-14">
          <div class="text-center space-y-4 fg-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#F2E7D6]">Menuju Hari Baik</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold">Susunan Acara Keluarga</h2>

            <div
              v-if="invitation.sections.show_countdown"
              class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4"
            >
              <div v-for="item in countdown" :key="item.label" class="rounded-2xl bg-[#FAF5EC]/12 border border-[#FAF5EC]/25 py-3.5 sm:py-5 px-2">
                <p class="font-serif text-2xl sm:text-4xl font-bold">{{ item.value }}</p>
                <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#F2E7D6] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <article
              v-for="ev in invitation.events"
              :key="ev.id"
              class="fg-reveal rounded-[26px] bg-[#FAF5EC] text-[#3B2B23] border border-[#B65D3B]/35 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div class="space-y-3.5">
                <span class="inline-block px-3.5 py-1 rounded-full bg-[#F2E7D6] text-[#B65D3B] text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Acara Keluarga
                </span>
                <h3 class="font-serif text-2xl font-bold">{{ ev.title }}</h3>
                <div class="space-y-2 text-sm text-[#5C4332]">
                  <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#B65D3B] shrink-0" /><span>{{ ev.date_label }}</span></p>
                  <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#B65D3B] shrink-0" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                  <div class="flex items-start gap-2.5">
                    <MapPin class="w-4 h-4 text-[#B65D3B] shrink-0 mt-0.5" />
                    <div>
                      <p class="font-semibold text-[#3B2B23]">{{ ev.venue_name }}</p>
                      <p class="text-xs sm:text-sm">{{ ev.address }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#3B2B23] transition-colors"
              >
                <span>Buka Google Maps</span>
                <ExternalLink class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section
        v-if="invitation.sections.show_gallery && invitation.gallery.length"
        id="fg-gallery"
        class="py-20 sm:py-28 px-4 sm:px-6 bg-[#FAF5EC]"
      >
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="text-center space-y-2 fg-reveal">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#B65D3B]">Galeri Foto</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold">Kenangan Keluarga</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="fg-reveal group relative aspect-square rounded-2xl overflow-hidden border border-[#B65D3B]/30 cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="fg-rsvp" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#F2E7D6]/75">
        <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 fg-reveal rounded-[26px] bg-[#FAF5EC] border border-[#B65D3B]/35 p-6 sm:p-8 space-y-5">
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
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="family-gathering" />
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
                placeholder="Tuliskan ucapan & doa restu..."
                class="w-full rounded-2xl bg-white border border-[#B65D3B]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#B65D3B]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-medium text-[#5D7052]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B65D3B] text-[#FAF5EC] text-xs font-semibold uppercase tracking-wider hover:bg-[#3B2B23] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 fg-reveal space-y-4">
            <h3 class="font-serif text-2xl font-bold">Doa &amp; Ucapan ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="rounded-2xl bg-[#FAF5EC] border border-[#B65D3B]/25 p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-[#F2E7D6] text-[#B65D3B]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#5C4332]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-6 bg-[#3B2B23] text-[#FAF5EC] text-center space-y-5">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">Terima Kasih</p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-[#FAF5EC]/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs uppercase tracking-[0.22em] text-[#C49A45]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF5EC]/50">
          SVARA BAHAGIA • Family Gathering
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF5EC]/92 backdrop-blur-md border border-[#B65D3B]/40 shadow-xl"
        aria-label="Navigasi Undangan Keluarga"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2B23] hover:bg-[#F2E7D6] cursor-pointer" @click="scrollToSection('fg-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2B23] hover:bg-[#F2E7D6] cursor-pointer" @click="scrollToSection('fg-couple')">
          <Users class="w-4 h-4" /><span>Pasangan</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2B23] hover:bg-[#F2E7D6] cursor-pointer" @click="scrollToSection('fg-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2B23] hover:bg-[#F2E7D6] cursor-pointer" @click="scrollToSection('fg-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2B23] hover:bg-[#F2E7D6] cursor-pointer" @click="scrollToSection('fg-rsvp')">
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
          class="fixed inset-0 z-50 bg-[#3B2B23]/92 backdrop-blur-md flex items-center justify-center p-4"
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
