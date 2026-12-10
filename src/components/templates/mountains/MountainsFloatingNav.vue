<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'mt-hero', label: 'Puncak', icon: Home },
  { id: 'mt-couple', label: 'Mempelai', icon: Users },
  { id: 'mt-events', label: 'Acara', icon: Calendar },
  { id: 'mt-gallery', label: 'Galeri', icon: Image },
  { id: 'mt-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Mountains"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#FAF8F3]/95 backdrop-blur-md border border-[#7F917B]/40 shadow-[0_14px_34px_-12px_rgba(43,62,49,0.24)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium text-[#2B3E31] hover:bg-[#ECEEEB] transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#647056]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#7F917B]/30 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#2B3E31] text-[#FAF8F3]' : 'bg-[#CFA6AB]/45 text-[#2B3E31]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
