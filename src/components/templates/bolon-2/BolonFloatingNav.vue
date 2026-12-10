<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'bolon-hero', label: 'Beranda', icon: Home },
  { id: 'bolon-couple', label: 'Mempelai', icon: Users },
  { id: 'bolon-events', label: 'Acara', icon: Calendar },
  { id: 'bolon-gallery', label: 'Galeri', icon: Image },
  { id: 'bolon-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Bolon 2"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-2xl bg-[#FAF6EE]/95 backdrop-blur-md border border-[#C49A45]/55 shadow-[0_14px_34px_-12px_rgba(28,25,23,0.28)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-medium text-[#1C1917] hover:bg-[#F2EAD9] transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#7A1E24]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#C49A45]/40 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#7A1E24] text-[#FAF6EE]' : 'bg-[#F2EAD9] text-[#1C1917]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
