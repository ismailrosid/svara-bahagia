<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'keshiki-hero', label: 'Beranda', icon: Home },
  { id: 'keshiki-couple', label: 'Mempelai', icon: Users },
  { id: 'keshiki-events', label: 'Acara', icon: Calendar },
  { id: 'keshiki-gallery', label: 'Galeri', icon: Image },
  { id: 'keshiki-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <nav
    class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FBF8F1]/92 backdrop-blur-md border border-[#8FA189]/40 shadow-[0_18px_40px_-10px_rgba(43,41,39,0.24)]"
    aria-label="Navigasi Undangan Keshiki"
  >
    <button
      v-for="item in navItems"
      :key="item.id"
      type="button"
      class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#2B2927] hover:bg-[#F4EFE4] hover:text-[#53654C] transition-colors cursor-pointer"
      @click="scrollToSection(item.id)"
    >
      <component :is="item.icon" class="w-4 h-4" />
      <span>{{ item.label }}</span>
    </button>

    <div class="w-px h-6 bg-[#8FA189]/35 mx-0.5" />

    <button
      type="button"
      class="w-9 h-9 rounded-full bg-[#2B2927] text-[#FBF8F1] hover:bg-[#53654C] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
      :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
      @click="emit('toggleMusic')"
    >
      <Volume2 v-if="isPlaying" class="w-4 h-4 text-[#E8B7BE]" />
      <VolumeX v-else class="w-4 h-4" />
    </button>
  </nav>
</template>
