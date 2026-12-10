<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'

const props = defineProps<{
  targetIso: string
  dateDisplay: string
}>()

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)
let timer: number | null = null

const updateCountdown = () => {
  const target = new Date(props.targetIso).getTime()
  const now = Date.now()
  const diff = Math.max(0, target - now)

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
  <section class="py-16 sm:py-22 px-5 bg-[#FAF6EF]">
    <div class="mulyo-reveal max-w-3xl mx-auto text-center space-y-6">
      <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5F6F52]">
        Menghitung Hari
      </p>
      <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#3D3028]">
        Menuju Hari Bahagia
      </h2>
      <p class="text-xs sm:text-sm text-[#7A6A5C]">{{ dateDisplay }}</p>

      <div class="grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto pt-2">
        <div
          v-for="item in [
            { label: 'Hari', value: days },
            { label: 'Jam', value: hours },
            { label: 'Menit', value: minutes },
            { label: 'Detik', value: seconds },
          ]"
          :key="item.label"
          class="rounded-2xl bg-[#F5EFE6] border border-[#7C9070]/25 py-4 px-2 sm:py-6 shadow-xs"
        >
          <span class="block font-serif text-2xl sm:text-4xl font-bold text-[#3D3028]">
            {{ String(item.value).padStart(2, '0') }}
          </span>
          <span class="block text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#7A6A5C] mt-1">
            {{ item.label }}
          </span>
        </div>
      </div>

      <MulyoFloralOrnament variant="divider" />
    </div>
  </section>
</template>
