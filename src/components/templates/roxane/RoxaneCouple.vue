<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="rx-couple" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#FDFCFA]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="rx-reveal flex items-baseline justify-between border-b border-[#181716]/15 pb-4">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#181716]">
          The Couple
        </h2>
        <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#7D7268]">
          MEMPELAI
        </span>
      </div>

      <!-- Asymmetric Modern Pair -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
        <!-- Bride -->
        <article class="md:col-span-6 rx-reveal space-y-5">
          <div class="aspect-[4/5] overflow-hidden bg-[#EAE3D8]">
            <img
              :src="bride.photo_url"
              :alt="bride.full_name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="space-y-1.5">
            <span class="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
              The Bride
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#181716]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#7D7268]">{{ bride.child_order }}</p>
            <p class="text-sm font-medium text-[#181716]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#7D7268] leading-relaxed pt-1">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#181716] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom (Editorial Offset) -->
        <article class="md:col-span-6 md:mt-16 rx-reveal space-y-5">
          <div class="aspect-[4/5] overflow-hidden bg-[#EAE3D8]">
            <img
              :src="groom.photo_url"
              :alt="groom.full_name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="space-y-1.5">
            <span class="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5E232B]">
              The Groom
            </span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#181716]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#7D7268]">{{ groom.child_order }}</p>
            <p class="text-sm font-medium text-[#181716]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#7D7268] leading-relaxed pt-1">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#181716] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
