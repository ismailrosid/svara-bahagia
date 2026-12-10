<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'tr-hero', label: 'Beranda', icon: Home },
  { id: 'tr-couple', label: 'Mempelai', icon: Users },
  { id: 'tr-events', label: 'Acara', icon: Calendar },
  { id: 'tr-gallery', label: 'Galeri', icon: Image },
  { id: 'tr-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Timeless Romance"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FBF8F4]/92 backdrop-blur-md border border-[#C8B098]/50 shadow-[0_14px_34px_-12px_rgba(52,38,34,0.2)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium text-[#342622] hover:bg-[#F1E2DF]/70 transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#C9969D]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#C8B098]/40 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#342622] text-[#FBF8F4]' : 'bg-[#F1E2DF] text-[#342622]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
