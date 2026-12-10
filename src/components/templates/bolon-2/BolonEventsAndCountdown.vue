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
  <section id="bolon-events" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#F2EAD9]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="bolon-reveal text-center space-y-2.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
          Jadwal &amp; Lokasi
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Rangkaian Acara Adat &amp; Resepsi
        </h2>
        <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
      </div>

      <!-- Cultural Countdown -->
      <div class="bolon-reveal grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto text-center">
        <div
          v-for="unit in [
            { label: 'Hari', val: days },
            { label: 'Jam', val: hours },
            { label: 'Menit', val: minutes },
            { label: 'Detik', val: seconds },
          ]"
          :key="unit.label"
          class="rounded-xl bg-[#1C1917] text-[#FAF6EE] border border-[#C49A45]/50 py-4 sm:py-5 shadow-xs"
        >
          <span class="block font-serif text-2xl sm:text-4xl font-bold text-[#C49A45]">
            {{ String(unit.val).padStart(2, '0') }}
          </span>
          <span class="block text-[10px] sm:text-xs font-medium uppercase tracking-wider text-[#FAF6EE]/80 mt-1">
            {{ unit.label }}
          </span>
        </div>
      </div>

      <!-- Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="bolon-reveal rounded-2xl bg-[#FAF6EE] border-2 border-[#C49A45]/50 p-7 sm:p-9 text-center space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div class="space-y-4">
            <span class="inline-block px-4 py-1 rounded-lg bg-[#7A1E24] text-[#FAF6EE] text-[11px] font-semibold uppercase tracking-widest">
              {{ ev.title }}
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {{ ev.venue_name }}
            </h3>
            <div class="space-y-2 text-sm text-[#1C1917]">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#7A1E24]" />
                <span class="font-medium">{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#7A1E24]" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#5C4033] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#C49A45] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="ev.maps_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1C1917] text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider hover:bg-[#7A1E24] transition-colors"
            >
              <MapPin class="w-3.5 h-3.5 text-[#C49A45]" />
              Petunjuk Google Maps
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
