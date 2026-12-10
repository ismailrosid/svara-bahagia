<script setup lang="ts">
import type { WeddingEventItem } from '@/types/invitation'
import MulyoSectionHeading from './MulyoSectionHeading.vue'
import MulyoButton from './MulyoButton.vue'
import { Calendar, Clock, MapPin } from 'lucide-vue-next'

defineProps<{
  events: WeddingEventItem[]
}>()
</script>

<template>
  <section id="mulyo-events" class="py-20 sm:py-26 px-5 bg-[#F5EFE6]/70">
    <div class="max-w-5xl mx-auto space-y-12">
      <div class="mulyo-reveal">
        <MulyoSectionHeading
          eyebrow="Rangkaian Acara"
          title="Waktu &amp; Tempat Pelaksanaan"
          subtitle="Kehadiran dan doa restu Anda adalah kado terindah bagi kami."
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <article
          v-for="ev in events"
          :key="ev.id"
          class="mulyo-reveal rounded-[28px] bg-[#FAF6EF] border border-[#7C9070]/25 p-7 sm:p-9 text-center shadow-xs flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <span
              class="inline-block px-4 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-[#7C9070]/15 text-[#5F6F52]"
            >
              {{ ev.title }}
            </span>

            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3D3028]">
              {{ ev.venue_name }}
            </h3>

            <div class="space-y-2.5 text-sm text-[#3D3028] pt-2">
              <p class="flex items-center justify-center gap-2">
                <Calendar class="w-4 h-4 text-[#7C9070] shrink-0" />
                <span class="font-medium">{{ ev.date_label }}</span>
              </p>
              <p class="flex items-center justify-center gap-2">
                <Clock class="w-4 h-4 text-[#7C9070] shrink-0" />
                <span>{{ ev.time_label }}</span>
              </p>
              <p class="flex items-start justify-center gap-2 text-xs sm:text-sm text-[#7A6A5C] max-w-xs mx-auto pt-1">
                <MapPin class="w-4 h-4 text-[#D8A7B1] shrink-0 mt-0.5" />
                <span>{{ ev.address }}</span>
              </p>
            </div>
          </div>

          <div class="pt-2">
            <MulyoButton
              variant="outline"
              :href="ev.maps_url"
              target="_blank"
            >
              <MapPin class="w-4 h-4" />
              Petunjuk Google Maps
            </MulyoButton>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
