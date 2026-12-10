<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { WeddingEventItem } from '@/types/invitation'
import { Calendar, Clock, MapPin, ArrowUpRight } from 'lucide-vue-next'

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
  <section id="rx-events" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#F6F3EE]">
    <div class="max-w-5xl mx-auto space-y-16">
      <!-- Minimalist Countdown -->
      <div class="rx-reveal border-y border-[#181716]/15 py-8">
        <p class="text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-[#5E232B] mb-6">
          Counting Down to Forever
        </p>
        <div class="grid grid-cols-4 divide-x divide-[#181716]/15 text-center">
          <div
            v-for="unit in [
              { label: 'Hari', val: days },
              { label: 'Jam', val: hours },
              { label: 'Menit', val: minutes },
              { label: 'Detik', val: seconds },
            ]"
            :key="unit.label"
            class="px-2"
          >
            <span class="block font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#181716]">
              {{ String(unit.val).padStart(2, '0') }}
            </span>
            <span class="block text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#7D7268] mt-1.5">
              {{ unit.label }}
            </span>
          </div>
        </div>
      </div>

      <!-- Structured Editorial Event Schedule -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <article
          v-for="(ev, idx) in events"
          :key="ev.id"
          class="rx-reveal bg-[#FDFCFA] border border-[#181716]/12 p-7 sm:p-9 flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between border-b border-[#181716]/10 pb-3">
              <span class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
                {{ ev.title }}
              </span>
              <span class="font-serif text-lg text-[#7D7268]/45">0{{ idx + 1 }}</span>
            </div>

            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#181716]">
              {{ ev.venue_name }}
            </h3>

            <div class="space-y-2 text-sm text-[#7D7268]">
              <p class="flex items-center gap-2 text-[#181716] font-medium">
                <Calendar class="w-4 h-4 text-[#5E232B] shrink-0" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center gap-2">
                <Clock class="w-4 h-4 text-[#5E232B] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start gap-2 text-xs sm:text-sm pt-1">
                <MapPin class="w-4 h-4 text-[#7D7268] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <a
            :href="ev.maps_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-6 py-3 bg-[#181716] text-[#FDFCFA] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#5E232B] transition-colors w-fit"
          >
            <span>Google Maps</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
