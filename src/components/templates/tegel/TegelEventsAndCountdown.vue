<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { WeddingEventItem } from '@/types/invitation'
import { Calendar, Clock, MapPin } from 'lucide-vue-next'

const props = defineProps<{
  events: WeddingEventItem[]
  targetIso: string
}>()

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)
let timer: number | null = null

const updateCountdown = () => {
  const target = new Date(props.targetIso).getTime()
  const diff = Math.max(0, target - Date.now())
  days.value = Math.floor(diff / (1000 * 60 * 60 * 24))
  hours.value = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  minutes.value = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  seconds.value = Math.floor((diff % (1000 * 60)) / 1000)
}

onMounted(() => {
  updateCountdown()
  timer = window.setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if (timer !== null) clearInterval(timer)
})
</script>

<template>
  <section id="tegel-events" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F2E7D3]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="tegel-reveal text-center space-y-2.5">
        <span class="text-[11px] font-bold uppercase tracking-[0.28em] text-[#C86446]">
          Jadwal &amp; Lokasi
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#3B2922]">
          Rangkaian Acara
        </h2>
      </div>

      <!-- Color-Blocked Retro Tile Countdown -->
      <div class="tegel-reveal grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto text-center">
        <div
          v-for="unit in [
            { label: 'Hari', val: days, bg: '#1F565E', text: '#FAF4E8' },
            { label: 'Jam', val: hours, bg: '#C86446', text: '#FAF4E8' },
            { label: 'Menit', val: minutes, bg: '#DFA943', text: '#3B2922' },
            { label: 'Detik', val: seconds, bg: '#3B2922', text: '#FAF4E8' },
          ]"
          :key="unit.label"
          class="rounded-2xl py-4 sm:py-5 shadow-xs"
          :style="{ backgroundColor: unit.bg, color: unit.text }"
        >
          <span class="block font-serif text-2xl sm:text-4xl font-bold">
            {{ String(unit.val).padStart(2, '0') }}
          </span>
          <span class="block text-[10px] sm:text-xs font-bold uppercase tracking-wider opacity-85 mt-1">
            {{ unit.label }}
          </span>
        </div>
      </div>

      <!-- Geometric Block Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="(ev, idx) in events"
          :key="ev.id"
          class="tegel-reveal rounded-[24px] bg-[#FAF4E8] border-[3px] p-7 sm:p-9 text-center space-y-5 shadow-xs flex flex-col justify-between"
          :class="idx === 0 ? 'border-[#1F565E]' : 'border-[#C86446]'"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#FAF4E8]"
              :class="idx === 0 ? 'bg-[#1F565E]' : 'bg-[#C86446]'"
            >
              {{ ev.title }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3B2922]">
              {{ ev.venue_name }}
            </h3>
            <div class="space-y-2 text-sm text-[#3B2922]">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#C86446]" />
                <span class="font-semibold">{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#C86446]" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#6B5449] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#1F565E] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="ev.maps_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B2922] text-[#FAF4E8] text-xs font-bold uppercase tracking-wider hover:bg-[#C86446] transition-colors"
            >
              <MapPin class="w-3.5 h-3.5 text-[#DFA943]" />
              Petunjuk Google Maps
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
