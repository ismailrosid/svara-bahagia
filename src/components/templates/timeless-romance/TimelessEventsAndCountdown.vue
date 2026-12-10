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
  <section id="tr-events" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#F6EFE8]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="tr-reveal text-center space-y-3">
        <p class="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#869482]">
          Rangkaian Acara
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#342622]">
          Save the Date
        </h2>
        <div class="w-14 h-px bg-[#C9969D] mx-auto" />
      </div>

      <!-- Minimalist Editorial Countdown -->
      <div class="tr-reveal grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto text-center">
        <div
          v-for="unit in [
            { label: 'Hari', val: days },
            { label: 'Jam', val: hours },
            { label: 'Menit', val: minutes },
            { label: 'Detik', val: seconds },
          ]"
          :key="unit.label"
          class="rounded-2xl bg-[#FBF8F4] border border-[#C8B098]/40 py-4 sm:py-6"
        >
          <span class="block font-serif text-2xl sm:text-4xl font-semibold text-[#342622]">
            {{ String(unit.val).padStart(2, '0') }}
          </span>
          <span class="block text-[10px] sm:text-xs uppercase tracking-widest text-[#8A7872] mt-1">
            {{ unit.label }}
          </span>
        </div>
      </div>

      <!-- Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="tr-reveal rounded-[26px] bg-[#FBF8F4] border border-[#C8B098]/45 p-7 sm:p-9 text-center space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div class="space-y-4">
            <span class="inline-block px-4 py-1 rounded-full bg-[#F1E2DF] text-[#342622] text-[11px] font-semibold uppercase tracking-widest">
              {{ ev.title }}
            </span>

            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#342622]">
              {{ ev.venue_name }}
            </h3>

            <div class="space-y-2 text-sm text-[#342622] pt-1">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#C9969D]" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#C9969D]" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#8A7872] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#869482] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-3">
            <a
              :href="ev.maps_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#342622] text-[#FBF8F4] text-xs font-semibold uppercase tracking-wider hover:bg-[#C9969D] hover:text-[#342622] transition-colors"
            >
              <MapPin class="w-3.5 h-3.5" />
              Buka Google Maps
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
