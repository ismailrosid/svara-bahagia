<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'bali-hero', label: 'Beranda', icon: Home },
  { id: 'bali-couple', label: 'Mempelai', icon: Users },
  { id: 'bali-events', label: 'Acara', icon: Calendar },
  { id: 'bali-gallery', label: 'Galeri', icon: Image },
  { id: 'bali-rsvp', label: 'RSVP', icon: MessageSquareHeart },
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
    class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF6EE]/92 backdrop-blur-md border border-[#C49A45]/45 shadow-[0_18px_40px_-10px_rgba(35,32,29,0.28)]"
    aria-label="Navigasi Undangan Rupa Bali"
  >
    <button
      v-for="item in navItems"
      :key="item.id"
      type="button"
      class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-[#23201D] hover:bg-[#EFE9DD] hover:text-[#B85A3A] transition-colors cursor-pointer"
      @click="scrollToSection(item.id)"
    >
      <component :is="item.icon" class="w-4 h-4" />
      <span>{{ item.label }}</span>
    </button>

    <div class="w-px h-6 bg-[#C49A45]/35 mx-0.5" />

    <button
      type="button"
      class="w-9 h-9 rounded-full bg-[#23201D] text-[#FAF6EE] hover:bg-[#B85A3A] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
      :aria-label="isPlaying ? 'Matikan musik' : 'Putar musik'"
      @click="emit('toggleMusic')"
    >
      <Volume2 v-if="isPlaying" class="w-4 h-4 text-[#C49A45]" />
      <VolumeX v-else class="w-4 h-4" />
    </button>
  </nav>
</template>
