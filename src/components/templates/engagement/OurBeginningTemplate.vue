<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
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
  rsvpFeedback.value = 'Terima kasih! Konfirmasi kehadiran Anda telah tercatat.'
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
    const heroImg = mainRef.value?.querySelector('.ob-hero-img')
    if (heroImg) {
      gsap.fromTo(
        heroImg,
        { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.4 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.95, ease: 'power3.out' }
      )
    }
    gsap.utils.toArray<HTMLElement>('.ob-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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
  <div class="min-h-screen bg-[#F8F7F4] text-[#252422] overflow-x-hidden">
    <!-- COVER -->
    <section
      v-if="!isOpened"
      class="relative h-[100dvh] w-full overflow-hidden bg-[#252422] text-[#F8F7F4] flex items-center justify-center px-5 py-6"
    >
      <div class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#A99B8B]/25" />

      <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-4">
        <div class="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#A99B8B] border-b border-[#A99B8B]/25 pb-2.5">
          <span>Engagement</span>
          <span>{{ invitation.event_date_display }}</span>
        </div>

        <div class="w-40 h-52 sm:w-52 sm:h-64 p-1.5 border border-[#A99B8B]/40 bg-[#1B1A18]">
          <img
            :src="invitation.hero_photo_url"
            :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
            class="w-full h-full object-cover"
          />
        </div>

        <h1 class="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8F7F4]">
          {{ invitation.bride.nickname }}
          <span class="italic font-normal text-[#A99B8B]">&amp;</span>
          {{ invitation.groom.nickname }}
        </h1>

        <div class="w-full max-w-xs border-y border-[#A99B8B]/25 py-2.5">
          <p class="text-[10px] uppercase tracking-[0.22em] text-[#A99B8B]">Kepada Yth.</p>
          <p class="font-serif text-base sm:text-lg text-[#F8F7F4] mt-0.5 truncate">{{ guestName }}</p>
        </div>

        <button
          type="button"
          class="group inline-flex items-center gap-3 px-7 py-3 bg-[#F8F7F4] text-[#252422] text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#EDEAE4] transition-colors cursor-pointer"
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
        id="ob-hero"
        class="relative min-h-[100dvh] pt-8 pb-28 sm:py-24 px-4 sm:px-8 flex items-center justify-center bg-[#F8F7F4]"
      >
        <div class="pointer-events-none absolute inset-4 sm:inset-8 border border-[#A99B8B]/30" />

        <div class="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div class="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left space-y-3 sm:space-y-5">
            <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6D6257]">
              Engagement Invitation
            </p>
            <h1 class="font-serif text-3xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] text-[#252422]">
              {{ invitation.bride.nickname }}
              <span class="italic font-normal text-[#A99B8B]">&amp;</span>
              {{ invitation.groom.nickname }}
            </h1>
            <p class="font-serif italic text-base sm:text-xl text-[#6D6257]">
              “{{ invitation.hero_tagline }}”
            </p>
            <div>
              <span class="inline-block px-4 py-2 border border-[#252422] text-xs font-medium uppercase tracking-[0.2em]">
                {{ invitation.event_date_display }}
              </span>
            </div>
          </div>

          <div class="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div class="ob-hero-img w-52 h-64 sm:w-72 sm:h-88 lg:w-full lg:h-auto lg:max-w-md lg:aspect-[4/5] p-2 sm:p-3 border border-[#A99B8B]/40 bg-[#EDEAE4]">
              <img :src="invitation.hero_photo_url" :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <!-- OPENING MESSAGE -->
      <section class="py-20 sm:py-24 px-4 sm:px-8 bg-[#EDEAE4]">
        <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start ob-reveal">
          <div class="md:col-span-4">
            <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6D6257]">01 • Undangan</p>
          </div>
          <div class="md:col-span-8 space-y-3">
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold">Langkah Awal Kami</h2>
            <p class="text-sm sm:text-base leading-relaxed text-[#6D6257]">{{ invitation.opening_message }}</p>
          </div>
        </div>
      </section>

      <!-- COUPLE PROFILES -->
      <section id="ob-couple" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F7F4]">
        <div class="max-w-6xl mx-auto space-y-12">
          <div class="border-b border-[#A99B8B]/35 pb-5 ob-reveal">
            <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6D6257]">02 • Calon Mempelai</p>
            <h2 class="font-serif text-3xl sm:text-5xl font-semibold mt-1">Profil Pasangan</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <article
              v-for="(person, role, idx) in { 'Calon Mempelai Wanita': invitation.bride, 'Calon Mempelai Pria': invitation.groom }"
              :key="role"
              class="ob-reveal space-y-5"
              :class="idx === 1 ? 'md:pt-10' : ''"
            >
              <div class="aspect-[4/5] p-2 border border-[#A99B8B]/40 bg-[#EDEAE4] overflow-hidden">
                <img :src="person.photo_url" :alt="person.full_name" class="w-full h-full object-cover" />
              </div>
              <div class="space-y-2">
                <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">{{ role }}</p>
                <h3 class="font-serif text-2xl sm:text-3xl font-semibold">{{ person.full_name }}</h3>
                <p class="text-xs sm:text-sm text-[#6D6257]">
                  {{ person.child_order }} <strong class="text-[#252422]">{{ person.father_name }}</strong> &amp;
                  <strong class="text-[#252422]">{{ person.mother_name }}</strong>
                </p>
                <p class="font-serif italic text-sm text-[#252422]">“{{ person.bio }}”</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- EVENTS & COUNTDOWN -->
      <section id="ob-events" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#252422] text-[#F8F7F4]">
        <div class="max-w-6xl mx-auto space-y-14">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#A99B8B]/25 pb-10 ob-reveal">
            <div class="lg:col-span-6 space-y-2">
              <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A99B8B]">03 • Jadwal Acara</p>
              <h2 class="font-serif text-3xl sm:text-5xl font-semibold">Detail Pertunangan</h2>
            </div>

            <div v-if="invitation.sections.show_countdown" class="lg:col-span-6 grid grid-cols-4 gap-3">
              <div v-for="item in countdown" :key="item.label" class="border border-[#A99B8B]/30 p-3 sm:p-4 text-center">
                <p class="font-serif text-2xl sm:text-4xl font-semibold">{{ item.value }}</p>
                <p class="text-[10px] uppercase tracking-[0.22em] text-[#A99B8B] mt-1">{{ item.label }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <article
              v-for="(ev, idx) in invitation.events"
              :key="ev.id"
              class="ob-reveal border border-[#A99B8B]/30 bg-[#1B1A18] p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div class="space-y-4">
                <span class="text-[11px] uppercase tracking-[0.24em] text-[#A99B8B]">Agenda 0{{ idx + 1 }}</span>
                <h3 class="font-serif text-2xl font-semibold">{{ ev.title }}</h3>
                <div class="space-y-2 text-sm text-[#EDEAE4]/85">
                  <p class="flex items-center gap-2.5"><Calendar class="w-4 h-4 text-[#A99B8B]" /><span>{{ ev.date_label }}</span></p>
                  <p class="flex items-center gap-2.5"><Clock class="w-4 h-4 text-[#A99B8B]" /><span>{{ ev.time_start }}<template v-if="ev.time_end"> – {{ ev.time_end }}</template></span></p>
                  <div class="flex items-start gap-2.5">
                    <MapPin class="w-4 h-4 text-[#A99B8B] shrink-0 mt-0.5" />
                    <div>
                      <p class="font-semibold text-[#F8F7F4]">{{ ev.venue_name }}</p>
                      <p class="text-xs text-[#A99B8B]">{{ ev.address }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                :href="ev.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-between w-full px-5 py-3 bg-[#F8F7F4] text-[#252422] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#EDEAE4] transition-colors"
              >
                <span>Buka Google Maps</span>
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL STORY -->
      <section v-if="invitation.sections.show_story && invitation.stories.length" class="py-20 sm:py-24 px-4 sm:px-8 bg-[#EDEAE4]">
        <div class="max-w-5xl mx-auto space-y-12">
          <div class="border-b border-[#A99B8B]/35 pb-5 ob-reveal">
            <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6D6257]">04 • Cerita Singkat</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold mt-1">Our Story</h2>
          </div>

          <div class="space-y-10">
            <article
              v-for="story in invitation.stories"
              :key="story.id"
              class="ob-reveal grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div v-if="story.photo_url" class="md:col-span-5 aspect-[4/3] border border-[#A99B8B]/35 p-1.5 bg-[#F8F7F4]">
                <img :src="story.photo_url" :alt="story.title" class="w-full h-full object-cover" />
              </div>
              <div class="space-y-2" :class="story.photo_url ? 'md:col-span-7' : 'md:col-span-12'">
                <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A99B8B]">{{ story.date_label }}</p>
                <h3 class="font-serif text-2xl font-semibold">{{ story.title }}</h3>
                <p class="text-sm sm:text-base text-[#6D6257]">{{ story.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- OPTIONAL GALLERY -->
      <section v-if="invitation.sections.show_gallery && invitation.gallery.length" id="ob-gallery" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F7F4]">
        <div class="max-w-6xl mx-auto space-y-10">
          <div class="border-b border-[#A99B8B]/35 pb-5 ob-reveal">
            <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6D6257]">05 • Galeri</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold mt-1">Potret Pertunangan</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <button
              v-for="(photo, idx) in invitation.gallery"
              :key="photo.id"
              type="button"
              class="ob-reveal aspect-[4/5] border border-[#A99B8B]/35 bg-[#EDEAE4] p-1.5 overflow-hidden cursor-pointer"
              @click="lightboxIndex = idx"
            >
              <img :src="photo.photo_url" :alt="photo.caption" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </section>

      <!-- OPTIONAL RSVP -->
      <section v-if="invitation.sections.show_rsvp" id="ob-rsvp" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#EDEAE4]">
        <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 ob-reveal border border-[#A99B8B]/40 bg-[#F8F7F4] p-6 sm:p-8 space-y-5">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D6257]">Konfirmasi Kehadiran</p>
              <h2 class="font-serif text-3xl font-semibold mt-1">RSVP &amp; Ucapan</h2>
            </div>

            <form class="space-y-4" @submit.prevent="handleRsvpSubmit">
              <input
                v-model="rsvpName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full bg-white border border-[#A99B8B]/45 px-4 py-3 text-sm focus:outline-none focus:border-[#252422]"
              />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomSelect v-model="rsvpAttendance" :options="attendanceOptions" variant="our-beginning" />
                <input
                  v-if="invitation.sections.show_guest_count"
                  v-model.number="rsvpCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="rsvpAttendance === 'tidak_hadir'"
                  class="w-full bg-white border border-[#A99B8B]/45 px-4 py-3 text-sm focus:outline-none disabled:opacity-50"
                />
              </div>
              <textarea
                v-model="rsvpMessage"
                rows="3"
                placeholder="Tuliskan doa & ucapan terbaik..."
                class="w-full bg-white border border-[#A99B8B]/45 px-4 py-3 text-sm focus:outline-none focus:border-[#252422]"
              />
              <p v-if="rsvpFeedback" class="text-xs font-medium text-[#252422]">{{ rsvpFeedback }}</p>
              <button
                type="submit"
                :disabled="isSubmittingRsvp"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#252422] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#6D6257] transition-colors cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ isSubmittingRsvp ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
              </button>
            </form>
          </div>

          <div class="lg:col-span-6 ob-reveal space-y-4">
            <h3 class="font-serif text-2xl font-semibold">Ucapan ({{ invitation.initial_wishes.length }})</h3>
            <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              <article
                v-for="wish in invitation.initial_wishes"
                :key="wish.id"
                class="border border-[#A99B8B]/35 bg-[#F8F7F4] p-5 space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="font-semibold text-sm">{{ wish.guest_name }}</p>
                  <span class="px-2.5 py-0.5 border border-[#A99B8B]/40 text-[10px] font-semibold uppercase text-[#6D6257]">
                    {{ formatBadge(wish.attendance) }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#6D6257]">{{ wish.message }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- CLOSING -->
      <footer class="py-24 px-4 sm:px-8 bg-[#252422] text-[#F8F7F4] text-center space-y-5">
        <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A99B8B]">Terima Kasih</p>
        <h2 class="font-serif text-4xl sm:text-6xl font-semibold">{{ invitation.closing.signature }}</h2>
        <p class="text-sm sm:text-base text-[#EDEAE4]/85 max-w-xl mx-auto">{{ invitation.closing.message }}</p>
        <p class="text-xs uppercase tracking-[0.24em] text-[#A99B8B]">{{ invitation.event_date_display }}</p>
        <p class="pt-4 text-[11px] uppercase tracking-[0.24em] text-[#A99B8B]/60">
          SVARA BAHAGIA • Our Beginning
        </p>
      </footer>

      <!-- FLOATING NAV -->
      <nav
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#F8F7F4]/95 backdrop-blur-md border border-[#A99B8B]/45 shadow-xl"
        aria-label="Navigasi Undangan Pertunangan"
      >
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#EDEAE4] cursor-pointer" @click="scrollToSection('ob-hero')">
          <Home class="w-4 h-4" /><span>Beranda</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#EDEAE4] cursor-pointer" @click="scrollToSection('ob-couple')">
          <Users class="w-4 h-4" /><span>Pasangan</span>
        </button>
        <button type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#EDEAE4] cursor-pointer" @click="scrollToSection('ob-events')">
          <Calendar class="w-4 h-4" /><span>Acara</span>
        </button>
        <button v-if="invitation.sections.show_gallery" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#EDEAE4] cursor-pointer" @click="scrollToSection('ob-gallery')">
          <ImageIcon class="w-4 h-4" /><span>Galeri</span>
        </button>
        <button v-if="invitation.sections.show_rsvp" type="button" class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold hover:bg-[#EDEAE4] cursor-pointer" @click="scrollToSection('ob-rsvp')">
          <MessageSquareHeart class="w-4 h-4" /><span>RSVP</span>
        </button>
        <div class="w-px h-6 bg-[#A99B8B]/35 mx-0.5" />
        <button
          type="button"
          class="w-9 h-9 bg-[#252422] text-[#F8F7F4] flex items-center justify-center shrink-0 cursor-pointer"
          :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
          @click="emit('toggleMusic')"
        >
          <Volume2 v-if="isPlaying" class="w-4 h-4 text-[#EDEAE4]" />
          <VolumeX v-else class="w-4 h-4" />
        </button>
      </nav>

      <!-- LIGHTBOX -->
      <Teleport to="body">
        <div
          v-if="lightboxIndex !== null && invitation.gallery[lightboxIndex]"
          class="fixed inset-0 z-50 bg-[#252422]/94 backdrop-blur-md flex items-center justify-center p-4"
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
