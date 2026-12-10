<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'mulyo-hero', label: 'Beranda', icon: Home },
  { id: 'mulyo-couple', label: 'Mempelai', icon: Users },
  { id: 'mulyo-events', label: 'Acara', icon: Calendar },
  { id: 'mulyo-gallery', label: 'Galeri', icon: Image },
  { id: 'mulyo-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Mulyo"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF6EF]/92 backdrop-blur-md border border-[#7C9070]/35 shadow-[0_14px_34px_-12px_rgba(61,48,40,0.22)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium text-[#3D3028] hover:bg-[#7C9070]/15 transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#5F6F52]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#7C9070]/25 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#5F6F52] text-[#FAF6EF]' : 'bg-[#D8A7B1]/35 text-[#3D3028]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
