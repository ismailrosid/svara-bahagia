<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'tegel-hero', label: 'Beranda', icon: Home },
  { id: 'tegel-couple', label: 'Mempelai', icon: Users },
  { id: 'tegel-events', label: 'Acara', icon: Calendar },
  { id: 'tegel-gallery', label: 'Galeri', icon: Image },
  { id: 'tegel-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Tegel"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF4E8]/95 backdrop-blur-md border-2 border-[#1F565E] shadow-[0_14px_34px_-12px_rgba(59,41,34,0.28)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#3B2922] hover:bg-[#F2E7D3] transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#C86446]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#3B2922]/20 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#1F565E] text-[#FAF4E8]' : 'bg-[#DFA943] text-[#3B2922]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
