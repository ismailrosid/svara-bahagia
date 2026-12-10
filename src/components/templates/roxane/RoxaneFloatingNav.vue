<script setup lang="ts">
import { Home, Users, Calendar, Image, MessageSquareHeart, Volume2, VolumeX } from 'lucide-vue-next'

defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggleMusic: []
}>()

const navItems = [
  { id: 'rx-hero', label: 'Top', icon: Home },
  { id: 'rx-couple', label: 'Couple', icon: Users },
  { id: 'rx-events', label: 'Events', icon: Calendar },
  { id: 'rx-gallery', label: 'Gallery', icon: Image },
  { id: 'rx-rsvp', label: 'RSVP', icon: MessageSquareHeart },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
    <nav
      aria-label="Navigasi Undangan Roxane"
      class="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 bg-[#FDFCFA]/95 backdrop-blur-md border border-[#181716]/20 shadow-[0_14px_34px_-12px_rgba(24,23,22,0.28)]"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-medium text-[#181716] hover:bg-[#EAE3D8]/65 transition-colors cursor-pointer"
        @click="scrollToSection(item.id)"
      >
        <component :is="item.icon" class="w-3.5 h-3.5 text-[#5E232B]" />
        <span>{{ item.label }}</span>
      </button>

      <div class="w-px h-5 bg-[#181716]/20 mx-0.5" />

      <button
        type="button"
        :aria-label="isPlaying ? 'Jeda musik latar' : 'Putar musik latar'"
        class="w-9 h-9 flex items-center justify-center transition-colors cursor-pointer"
        :class="isPlaying ? 'bg-[#181716] text-[#FDFCFA]' : 'bg-[#EAE3D8] text-[#181716]'"
        @click="emit('toggleMusic')"
      >
        <Volume2 v-if="isPlaying" class="w-4 h-4" />
        <VolumeX v-else class="w-4 h-4" />
      </button>
    </nav>
  </div>
</template>
