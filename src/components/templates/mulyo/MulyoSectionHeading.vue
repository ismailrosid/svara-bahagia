<script setup lang="ts">
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'

defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="text-center max-w-2xl mx-auto space-y-2.5">
    <p
      v-if="eyebrow"
      class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#5F6F52]"
    >
      {{ eyebrow }}
    </p>
    <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-[#3D3028] leading-tight">
      {{ title }}
    </h2>
    <MulyoFloralOrnament variant="divider" />
    <p
      v-if="subtitle"
      class="text-sm sm:text-base text-[#7A6A5C] leading-relaxed pt-1"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
