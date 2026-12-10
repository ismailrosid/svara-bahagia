<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="tr-couple" class="py-20 sm:py-28 px-5 sm:px-8 bg-[#FBF8F4]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="tr-reveal text-center space-y-3">
        <p class="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#869482]">
          Mempelai
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#342622]">
          Yang Berbahagia
        </h2>
        <div class="w-14 h-px bg-[#C9969D] mx-auto" />
      </div>

      <!-- Asymmetrical Editorial Pair -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <!-- Bride -->
        <article class="tr-reveal space-y-6 text-center md:text-left">
          <div class="relative max-w-sm mx-auto md:mx-0">
            <div class="rounded-[26px] overflow-hidden border-[5px] border-white shadow-[0_22px_50px_-18px_rgba(52,38,34,0.18)] aspect-[4/5] bg-[#F6EFE8]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span
              class="inline-block mt-3 px-4 py-1 rounded-full bg-[#F1E2DF] text-[#342622] text-[11px] font-semibold uppercase tracking-widest"
            >
              Mempelai Wanita
            </span>
          </div>

          <div class="space-y-2">
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#342622]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#869482]">{{ bride.child_order }}</p>
            <p class="text-sm font-medium text-[#342622]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#8A7872] leading-relaxed pt-1">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#C9969D] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Groom (Subtle Editorial Offset on Desktop) -->
        <article class="tr-reveal space-y-6 text-center md:text-left md:mt-14">
          <div class="relative max-w-sm mx-auto md:mx-0">
            <div class="rounded-[26px] overflow-hidden border-[5px] border-white shadow-[0_22px_50px_-18px_rgba(52,38,34,0.18)] aspect-[4/5] bg-[#F6EFE8]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span
              class="inline-block mt-3 px-4 py-1 rounded-full bg-[#F6EFE8] border border-[#C8B098]/45 text-[#342622] text-[11px] font-semibold uppercase tracking-widest"
            >
              Mempelai Pria
            </span>
          </div>

          <div class="space-y-2">
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#342622]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#869482]">{{ groom.child_order }}</p>
            <p class="text-sm font-medium text-[#342622]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs sm:text-sm text-[#8A7872] leading-relaxed pt-1">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#C9969D] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
