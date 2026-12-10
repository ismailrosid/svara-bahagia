<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-vue-next'
import type { WeddingEventItem } from '@/types/invitation'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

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
  <section id="dawn-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#59634F] text-[#FAF6EF]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="text-center space-y-4 dawn-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#E9D7B9]">
          Menuju Hari Bahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6EF]">
          Waktu &amp; Lokasi Acara
        </h2>
        <div
          class="flex justify-center text-[#E9D7B9]"
          v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
        />

        <div class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
          <div
            v-for="item in countdown"
            :key="item.label"
            class="rounded-2xl bg-[#FAF6EF]/10 border border-[#E9D7B9]/35 py-3.5 sm:py-5 px-2 backdrop-blur-sm"
          >
            <p class="font-serif text-2xl sm:text-4xl font-bold text-[#FAF6EF]">
              {{ item.value }}
            </p>
            <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#E9D7B9] mt-1">
              {{ item.label }}
            </p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="dawn-reveal rounded-[28px] bg-[#FAF6EF] text-[#59634F] border border-[#E9D7B9]/55 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-3.5 py-1 rounded-full bg-[#EBC9B8]/40 text-[#59634F] text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              Sunrise Venue
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#59634F]">
              {{ ev.title }}
            </h3>

            <div class="space-y-2.5 text-sm text-[#A39383]">
              <p class="flex items-center gap-2.5">
                <Calendar class="w-4 h-4 text-[#D9AFA8] shrink-0" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center gap-2.5">
                <Clock class="w-4 h-4 text-[#D9AFA8] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <div class="flex items-start gap-2.5">
                <MapPin class="w-4 h-4 text-[#D9AFA8] shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-[#59634F]">{{ ev.venue_name }}</p>
                  <p class="text-xs sm:text-sm text-[#A39383]">{{ ev.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <a
            :href="ev.maps_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#59634F] text-[#FAF6EF] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#A39383] transition-colors"
          >
            <span>Petunjuk Lokasi Google Maps</span>
            <ExternalLink class="w-4 h-4" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
