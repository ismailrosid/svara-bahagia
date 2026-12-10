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
  <section id="mt-events" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#ECEEEB]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="mt-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#647056]">
          Destination Journal
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#2B3E31]">
          Waktu &amp; Lokasi Acara
        </h2>
      </div>

      <!-- Serene Alpine Countdown -->
      <div class="mt-reveal grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto text-center">
        <div
          v-for="unit in [
            { label: 'Hari', val: days },
            { label: 'Jam', val: hours },
            { label: 'Menit', val: minutes },
            { label: 'Detik', val: seconds },
          ]"
          :key="unit.label"
          class="rounded-2xl bg-[#FAF8F3] border border-[#7F917B]/30 py-4 sm:py-5 shadow-xs"
        >
          <span class="block font-serif text-2xl sm:text-4xl font-bold text-[#2B3E31]">
            {{ String(unit.val).padStart(2, '0') }}
          </span>
          <span class="block text-[10px] sm:text-xs font-medium uppercase tracking-wider text-[#767C7A] mt-1">
            {{ unit.label }}
          </span>
        </div>
      </div>

      <!-- Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="mt-reveal rounded-[26px] bg-[#FAF8F3] border border-[#7F917B]/30 p-7 sm:p-9 text-center space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div class="space-y-4">
            <span class="inline-block px-4 py-1 rounded-full bg-[#7F917B]/15 text-[#2B3E31] text-[11px] font-semibold uppercase tracking-widest">
              {{ ev.title }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#2B3E31]">
              {{ ev.venue_name }}
            </h3>
            <div class="space-y-2 text-sm text-[#2B3E31]">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#7F917B]" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#7F917B]" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#767C7A] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#CFA6AB] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="ev.maps_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B3E31] text-[#FAF8F3] text-xs font-semibold hover:bg-[#647056] transition-colors"
            >
              <MapPin class="w-3.5 h-3.5 text-[#CFA6AB]" />
              Petunjuk Google Maps
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
