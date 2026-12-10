<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-vue-next'
import type { WeddingEventItem } from '@/types/invitation'
import { RUPA_BALI_ASSETS } from '@/design-system/templates/rupa-bali/rupaBali.assets'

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
  <section id="bali-events" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#22382B] text-[#FAF6EE]">
    <div class="max-w-5xl mx-auto space-y-14">
      <!-- Countdown Header -->
      <div class="text-center space-y-4 bali-reveal">
        <p class="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A45]">
          Menuju Hari Bahagia
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6EE]">
          Rangkaian Acara Pernikahan
        </h2>
        <div
          class="flex justify-center text-[#C49A45]"
          v-html="RUPA_BALI_ASSETS.ornamentalDivider"
        />

        <!-- Countdown Grid -->
        <div class="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto pt-4">
          <div
            v-for="item in countdown"
            :key="item.label"
            class="rounded-2xl bg-[#FAF6EE]/8 border border-[#C49A45]/35 py-3.5 sm:py-5 px-2 backdrop-blur-sm"
          >
            <p class="font-serif text-2xl sm:text-4xl font-bold text-[#FAF6EE]">
              {{ item.value }}
            </p>
            <p class="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#C49A45] mt-1">
              {{ item.label }}
            </p>
          </div>
        </div>
      </div>

      <!-- Event Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="bali-reveal rounded-[28px] bg-[#FAF6EE] text-[#23201D] border border-[#C49A45]/45 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-3.5 py-1 rounded-full bg-[#EFE9DD] text-[#B85A3A] text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              Rupa Bali Venue
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#23201D]">
              {{ ev.title }}
            </h3>

            <div class="space-y-2.5 text-sm text-[#5C4636]">
              <p class="flex items-center gap-2.5">
                <Calendar class="w-4 h-4 text-[#B85A3A] shrink-0" />
                <span>{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center gap-2.5">
                <Clock class="w-4 h-4 text-[#B85A3A] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <div class="flex items-start gap-2.5">
                <MapPin class="w-4 h-4 text-[#B85A3A] shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-[#23201D]">{{ ev.venue_name }}</p>
                  <p class="text-xs sm:text-sm text-[#6F6B64]">{{ ev.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <a
            :href="ev.maps_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#23201D] text-[#FAF6EE] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#B85A3A] transition-colors"
          >
            <span>Petunjuk Lokasi Google Maps</span>
            <ExternalLink class="w-4 h-4" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
