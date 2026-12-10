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
  <section id="gj-events" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F2F5EC]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="gj-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#789268]">
          Jadwal &amp; Lokasi
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#213526]">
          Perayaan di Taman
        </h2>
      </div>

      <!-- Playful Botanical Countdown -->
      <div class="gj-reveal grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto text-center">
        <div
          v-for="(unit, idx) in [
            { label: 'Hari', val: days, bg: '#F4D37E' },
            { label: 'Jam', val: hours, bg: '#F09E8C' },
            { label: 'Menit', val: minutes, bg: '#E0A3B0' },
            { label: 'Detik', val: seconds, bg: '#8DAE78' },
          ]"
          :key="unit.label"
          class="rounded-3xl bg-[#FBF9F2] border border-[#8DAE78]/30 py-4 sm:py-5 shadow-xs relative overflow-hidden"
        >
          <span
            class="absolute top-0 inset-x-0 h-1.5"
            :style="{ backgroundColor: unit.bg }"
          />
          <span class="block font-serif text-2xl sm:text-4xl font-bold text-[#213526] mt-1">
            {{ String(unit.val).padStart(2, '0') }}
          </span>
          <span class="block text-[10px] sm:text-xs font-medium uppercase tracking-wider text-[#556B58] mt-1">
            {{ unit.label }}
          </span>
          <span class="sr-only">{{ idx }}</span>
        </div>
      </div>

      <!-- Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="(ev, idx) in events"
          :key="ev.id"
          class="gj-reveal rounded-[30px] bg-[#FBF9F2] border border-[#8DAE78]/35 p-7 sm:p-9 text-center space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-4 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest text-[#213526]"
              :style="{ backgroundColor: idx === 0 ? '#F4D37E80' : '#F09E8C66' }"
            >
              {{ ev.title }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#213526]">
              {{ ev.venue_name }}
            </h3>
            <div class="space-y-2 text-sm text-[#213526]">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#789268]" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#789268]" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#556B58] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#F09E8C] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="ev.maps_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#213526] text-[#FBF9F2] text-xs font-semibold hover:bg-[#789268] transition-colors"
            >
              <MapPin class="w-3.5 h-3.5 text-[#F4D37E]" />
              Petunjuk Google Maps
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
