<script setup lang="ts">
import type { WeddingInvitationData } from '@/types/invitation'

defineProps<{
  invitation: WeddingInvitationData
}>()
</script>

<template>
  <section id="rx-intro" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#F6F3EE]">
    <div class="max-w-5xl mx-auto space-y-20">
      <!-- Split Contemporary Opening Message -->
      <div class="rx-reveal grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-[#181716]/15 pb-16">
        <div class="md:col-span-5">
          <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5E232B]">
            Welcoming Note
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#181716] mt-2 leading-tight">
            Simplicity, Sincerity, Forever.
          </h2>
        </div>
        <div class="md:col-span-7">
          <p class="text-sm sm:text-base text-[#7D7268] leading-relaxed">
            {{ invitation.opening_subtitle }} Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kehormatan dan kebahagiaan tersendiri bagi kami dalam memulai perjalanan hidup bersama.
          </p>
        </div>
      </div>

      <!-- Minimalist Centered Quran Verse -->
      <div class="rx-reveal max-w-3xl mx-auto text-center space-y-6">
        <p
          dir="rtl"
          lang="ar"
          class="text-xl sm:text-2xl md:text-[26px] leading-[2] text-[#181716] font-serif"
        >
          {{ invitation.quote.arabic }}
        </p>
        <div class="w-12 h-px bg-[#5E232B] mx-auto" />
        <p class="text-sm sm:text-base text-[#7D7268] italic font-serif leading-relaxed">
          {{ invitation.quote.translation }}
        </p>
        <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#181716]">
          {{ invitation.quote.reference }}
        </p>
      </div>
    </div>
  </section>
</template>
