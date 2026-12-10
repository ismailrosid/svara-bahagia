<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-vue-next'
import type { WeddingEventItem } from '@/types/invitation'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

const props = defineProps<{
  targetIso: string
  events: WeddingEventItem[]
}>()

const now = ref(Date.now())
let timer: number | undefined

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})

const countdown = computed(() => {
  const diff = Math.max(0, new Date(props.targetIso).getTime() - now.value)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return [
    { label: 'Hari', value: String(days).padStart(2, '0') },
    { label: 'Jam', value: String(hours).padStart(2, '0') },
    { label: 'Menit', value: String(minutes).padStart(2, '0') },
    { label: 'Detik', value: String(seconds).padStart(2, '0') },
  ]
})
</script>

<template>
  <section id="keshiki-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#53654C] text-[#FBF8F1]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-4 keshiki-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#E8B7BE]">
          Menuju Hari Bahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FBF8F1]">
          Waktu &amp; Lokasi Acara
        </h2>
        <div
          class="flex justify-center text-[#E8B7BE]"
          v-html="KESHIKI_ASSETS.botanicalDivider"
        />

        <div class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
          <div
            v-for="item in countdown"
            :key="item.label"
            class="rounded-2xl bg-[#FBF8F1]/10 border border-[#E8B7BE]/35 py-3.5 sm:py-5 px-2 backdrop-blur-sm"
          >
            <p class="font-serif text-2xl sm:text-4xl font-bold text-[#FBF8F1]">
              {{ item.value }}
            </p>
            <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#E8B7BE] mt-1">
              {{ item.label }}
            </p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="keshiki-reveal rounded-[28px] bg-[#FBF8F1] text-[#2B2927] border border-[#8FA189]/40 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-3.5 py-1 rounded-full bg-[#F4EFE4] text-[#53654C] text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              Garden Venue
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2B2927]">
              {{ ev.title }}
            </h3>

            <div class="space-y-2.5 text-sm text-[#736D65]">
              <p class="flex items-center gap-2.5">
                <Calendar class="w-4 h-4 text-[#B77363] shrink-0" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center gap-2.5">
                <Clock class="w-4 h-4 text-[#B77363] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <div class="flex items-start gap-2.5">
                <MapPin class="w-4 h-4 text-[#B77363] shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-[#2B2927]">{{ ev.venue_name }}</p>
                  <p class="text-xs sm:text-sm text-[#736D65]">{{ ev.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <a
            :href="ev.maps_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#2B2927] text-[#FBF8F1] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#53654C] transition-colors"
          >
            <span>Petunjuk Lokasi Google Maps</span>
            <ExternalLink class="w-4 h-4" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
