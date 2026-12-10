<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'
import { NEWS_EDITORIAL_LABELS } from '@/design-system/templates/news/news.assets'
import NewsBotanicalAccent from './NewsBotanicalAccent.vue'
import { ArrowUpRight } from 'lucide-vue-next'

defineProps<{
  invitation: WeddingInvitationData
  guestName: string
  isOpen: boolean
}>()

const emit = defineEmits<{
  open: []
}>()
</script>

<template>
  <Transition
    leave-active-class="transition-all duration-900 ease-in-out"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-full"
  >
    <div
      v-if="!isOpen"
      class="fixed inset-0 z-50 h-[100dvh] bg-[#FAF8F5] text-[#1A1817] flex flex-col justify-between p-4 sm:p-8 overflow-hidden"
    >
      <!-- Top Editorial Masthead Bar -->
      <div class="max-w-5xl mx-auto w-full border-y border-[#1A1817]/20 py-1.5 sm:py-2.5 flex items-center justify-between text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#4A4643] shrink-0">
        <span>{{ NEWS_EDITORIAL_LABELS.issueTag }}</span>
        <span class="hidden sm:inline text-[#6E353B]">{{ NEWS_EDITORIAL_LABELS.specialTag }}</span>
        <span>EST. {{ new Date(invitation.wedding_date_iso).getFullYear() }}</span>
      </div>

      <!-- Center Magazine Cover Composition -->
      <div class="relative max-w-4xl mx-auto w-full my-auto py-2 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-10 items-center">
        <!-- Botanical Line Accent -->
        <NewsBotanicalAccent
          variant="pressed-stem"
          class="hidden md:block absolute -right-8 -top-6 w-24 h-36 opacity-75"
        />

        <!-- Left: Couple Portrait -->
        <div class="md:col-span-6">
          <div class="relative mx-auto w-44 h-52 sm:w-auto sm:h-auto sm:max-w-sm sm:aspect-[4/5] overflow-hidden border border-[#1A1817]/15 bg-[#F3EFEA] p-1.5 sm:p-2">
            <img
              :src="invitation.hero_photo_url"
              :alt="`${invitation.bride.nickname} & ${invitation.groom.nickname}`"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <!-- Right: Expressive Editorial Masthead & Guest Box -->
        <div class="md:col-span-6 text-center md:text-left space-y-2.5 sm:space-y-5">
          <p class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7F8E7B]">
            THE WEDDING OF
          </p>

          <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#1A1817] leading-[1.06] tracking-tight">
            {{ invitation.bride.nickname }}
            <span class="italic font-normal text-[#C78D94] text-2xl sm:text-4xl mx-1 sm:block sm:my-1">
              &amp;
            </span>
            {{ invitation.groom.nickname }}
          </h1>

          <div class="border-t border-b border-[#1A1817]/15 py-2 sm:py-3 flex items-center justify-center md:justify-between text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4A4643]">
            <span>{{ invitation.wedding_date_display }}</span>
          </div>

          <div class="bg-[#F3EFEA] border border-[#1A1817]/12 p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
            <p class="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#4A4643]">
              Edisi Khusus Untuk
            </p>
            <p class="font-serif text-base sm:text-xl font-semibold text-[#1A1817]">
              {{ guestName }}
            </p>
          </div>

          <button
            type="button"
            class="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 sm:py-3.5 bg-[#1A1817] text-[#FAF8F5] text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-[#6E353B] transition-colors cursor-pointer"
            @click="emit('open')"
          >
            <span>Buka Undangan</span>
            <ArrowUpRight class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Bottom Editorial Footer Line -->
      <div class="max-w-5xl mx-auto w-full border-t border-[#1A1817]/15 pt-2 sm:pt-3 flex items-center justify-center sm:justify-between text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#4A4643] shrink-0">
        <span>SVARA BAHAGIA PUBLICATION</span>
        <span class="hidden sm:inline">{{ NEWS_EDITORIAL_LABELS.editionPrefix }}</span>
      </div>
    </div>
  </Transition>
</template>
