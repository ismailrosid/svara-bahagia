<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'news-hero', label: 'Sampul', icon: Home },
  { id: 'news-couple', label: 'Mempelai', icon: Users },
  { id: 'news-events', label: 'Acara', icon: Calendar },
  { id: 'news-gallery', label: 'Galeri', icon: Image },
  { id: 'news-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan News"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#FAF8F5]/95 backdrop-blur-md border border-[#1A1817]/20 shadow-[0_14px_34px_-12px_rgba(26,24,23,0.22)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-medium text-[#1A1817] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#6E353B]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#1A1817]/20 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#1A1817] text-[#FAF8F5]' : 'bg-[#F3EFEA] text-[#1A1817]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
