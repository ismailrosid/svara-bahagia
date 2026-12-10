<script setup lang="ts">
import type { InvitationCollection } from '@/types'
import { Calendar, MapPin, Sparkles } from 'lucide-vue-next'

defineProps<{
  item: InvitationCollection
  compact?: boolean
}>()
</script>

<template>
  <div
    :class="[
      'relative mx-auto rounded-[28px] p-2 bg-[#392B38] shadow-studio transition-transform duration-500',
      compact ? 'w-[215px] h-[410px]' : 'w-[250px] sm:w-[270px] h-[480px] sm:h-[510px]',
    ]"
  >
    <!-- Speaker Notch -->
    <div
      class="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#392B38] rounded-full z-20 flex items-center justify-center"
    >
      <span class="w-6 h-1 rounded-full bg-white/20" />
    </div>

    <!-- Screen -->
    <div
      class="relative w-full h-full rounded-[22px] overflow-hidden flex flex-col justify-between p-4 pt-8 text-center"
      :style="{
        background: `linear-gradient(160deg, ${item.themePalette[1]} 0%, ${item.themePalette[0]}33 55%, ${item.themePalette[1]} 100%)`,
      }"
    >
      <!-- Decorative organic blobs inside phone screen -->
      <div
        class="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-xl opacity-45 pointer-events-none"
        :style="{ backgroundColor: item.themePalette[0] }"
      />
      <div
        class="absolute -bottom-10 -left-10 w-28 h-28 rounded-full blur-xl opacity-40 pointer-events-none"
        :style="{ backgroundColor: item.themePalette[2] === '#392B38' ? item.themePalette[0] : item.themePalette[2] }"
      />

      <!-- Top invite label -->
      <div class="relative z-10">
        <span
          class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/80 text-[#392B38] shadow-xs"
        >
          <Sparkles class="w-2.5 h-2.5 text-[#F48FB1]" />
          {{ item.category }}
        </span>
      </div>

      <!-- Centerpiece Invite Card -->
      <div class="relative z-10 my-auto py-3 px-2 rounded-2xl bg-white/75 backdrop-blur-xs border border-white shadow-xs">
        <p class="text-[10px] uppercase tracking-[0.2em] text-[#806B77] mb-1">
          Undangan Spesial
        </p>
        <h4 class="font-serif text-xl sm:text-2xl font-bold text-[#392B38] leading-tight">
          {{ item.coupleOrHost }}
        </h4>
        <div
          class="w-10 h-0.5 mx-auto my-2.5 rounded-full"
          :style="{ backgroundColor: item.themePalette[0] }"
        />
        <p class="text-[11px] font-medium text-[#392B38] flex items-center justify-center gap-1">
          <Calendar class="w-3 h-3 shrink-0" :style="{ color: item.themePalette[0] }" />
          <span class="truncate">{{ item.eventDate }}</span>
        </p>
        <p class="text-[10px] text-[#806B77] mt-1 flex items-center justify-center gap-1">
          <MapPin class="w-3 h-3 shrink-0" :style="{ color: item.themePalette[0] }" />
          <span class="truncate">{{ item.venue }}</span>
        </p>
      </div>

      <!-- Bottom Action Pill -->
      <div class="relative z-10">
        <div
          class="w-full py-2 rounded-full text-[11px] font-semibold text-white shadow-sm"
          :style="{ backgroundColor: '#392B38' }"
        >
          Buka Undangan
        </div>
      </div>
    </div>
  </div>
</template>
