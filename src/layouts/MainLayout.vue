<script setup lang="ts">
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'

const emit = defineEmits<{
  openInquiry: []
}>()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FFF8F0] text-[#392B38]">
    <Navbar @open-inquiry="emit('openInquiry')" />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>
