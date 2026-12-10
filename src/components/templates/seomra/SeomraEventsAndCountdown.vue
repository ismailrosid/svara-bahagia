<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Calendar, Clock, MapPin, ArrowUpRight } from 'lucide-vue-next'
import type { WeddingEventItem } from '@/types/invitation'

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
  <section id="seomra-events" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#171717] text-[#F8F7F3]">
    <div class="max-w-6xl mx-auto space-y-14">
      <!-- Header & Minimalist Countdown -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED7CC]/20 pb-10 seomra-reveal">
        <div class="lg:col-span-6 space-y-2">
          <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A99B8B]">
            04 • Rangkaian Acara
          </p>
          <h2 class="font-serif text-3xl sm:text-5xl font-semibold text-[#F8F7F3]">
            Waktu &amp; Tempat
          </h2>
        </div>

        <div class="lg:col-span-6 grid grid-cols-4 gap-3 sm:gap-4">
          <div
            v-for="item in countdown"
            :key="item.label"
            class="border border-[#DED7CC]/25 p-3 sm:p-4 text-center"
          >
            <p class="font-serif text-2xl sm:text-4xl font-semibold text-[#F8F7F3]">
              {{ item.value }}
            </p>
            <p class="text-[10px] uppercase tracking-[0.22em] text-[#A99B8B] mt-1">
              {{ item.label }}
            </p>
          </div>
        </div>
      </div>

      <!-- Editorial Event Panels -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <article
          v-for="(ev, idx) in events"
          :key="ev.id"
          class="seomra-reveal border border-[#DED7CC]/25 bg-[#292929]/60 p-6 sm:p-9 flex flex-col justify-between space-y-8"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between border-b border-[#DED7CC]/15 pb-3">
              <span class="text-[11px] uppercase tracking-[0.26em] text-[#A99B8B]">
                Event 0{{ idx + 1 }}
              </span>
              <span class="text-[11px] uppercase tracking-[0.22em] text-[#DED7CC]">
                {{ ev.date_label }}
              </span>
            </div>

            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F7F3]">
              {{ ev.title }}
            </h3>

            <div class="space-y-2.5 text-sm text-[#DED7CC]">
              <p class="flex items-center gap-2.5">
                <Calendar class="w-4 h-4 text-[#A99B8B] shrink-0" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center gap-2.5">
                <Clock class="w-4 h-4 text-[#A99B8B] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <div class="flex items-start gap-2.5">
                <MapPin class="w-4 h-4 text-[#A99B8B] shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-[#F8F7F3]">{{ ev.venue_name }}</p>
                  <p class="text-xs sm:text-sm text-[#A99B8B]">{{ ev.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <a
            :href="ev.maps_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-between w-full px-5 py-3.5 bg-[#F8F7F3] text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#DED7CC] transition-colors"
          >
            <span>Buka Google Maps</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
