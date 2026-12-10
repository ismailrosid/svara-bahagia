<script setup lang="ts">
import type { PersonProfile } from '@/types/invitation'
import MulyoSectionHeading from './MulyoSectionHeading.vue'
import MulyoFloralOrnament from './MulyoFloralOrnament.vue'

defineProps<{
  bride: PersonProfile
  groom: PersonProfile
}>()
</script>

<template>
  <section id="mulyo-couple" class="py-20 sm:py-26 px-5 bg-[#FAF6EF]">
    <div class="max-w-5xl mx-auto space-y-14">
      <div class="mulyo-reveal">
        <MulyoSectionHeading
          eyebrow="Mempelai"
          title="Pasangan yang Berbahagia"
          subtitle="Dengan memohon berkah dan ridho-Nya, kami bermaksud mengikat janji suci pernikahan."
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-11 gap-10 md:gap-6 items-center">
        <!-- Bride -->
        <article class="md:col-span-5 mulyo-reveal text-center space-y-5">
          <div class="relative mx-auto w-52 h-64 sm:w-56 sm:h-72">
            <div
              class="absolute -inset-2.5 rounded-t-full rounded-b-3xl border border-[#D8A7B1]/50 pointer-events-none"
            />
            <div class="w-full h-full rounded-t-full rounded-b-2xl overflow-hidden border-4 border-white shadow-md bg-[#F5EFE6]">
              <img
                :src="bride.photo_url"
                :alt="bride.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3D3028]">
              {{ bride.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#5F6F52]">{{ bride.child_order }}</p>
            <p class="text-sm font-medium text-[#3D3028]">
              {{ bride.father_name }} &amp; {{ bride.mother_name }}
            </p>
            <p class="text-xs text-[#7A6A5C] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ bride.bio }}
            </p>
            <p v-if="bride.instagram" class="text-xs font-semibold text-[#5F6F52] pt-1">
              {{ bride.instagram }}
            </p>
          </div>
        </article>

        <!-- Ampersand Floral Divider -->
        <div class="md:col-span-1 flex flex-col items-center justify-center py-2">
          <span class="font-serif text-4xl sm:text-5xl italic text-[#D8A7B1]">&amp;</span>
          <MulyoFloralOrnament variant="divider" class="w-24! mt-2" />
        </div>

        <!-- Groom -->
        <article class="md:col-span-5 mulyo-reveal text-center space-y-5">
          <div class="relative mx-auto w-52 h-64 sm:w-56 sm:h-72">
            <div
              class="absolute -inset-2.5 rounded-t-full rounded-b-3xl border border-[#7C9070]/45 pointer-events-none"
            />
            <div class="w-full h-full rounded-t-full rounded-b-2xl overflow-hidden border-4 border-white shadow-md bg-[#F5EFE6]">
              <img
                :src="groom.photo_url"
                :alt="groom.full_name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#3D3028]">
              {{ groom.full_name }}
            </h3>
            <p class="text-xs font-medium text-[#5F6F52]">{{ groom.child_order }}</p>
            <p class="text-sm font-medium text-[#3D3028]">
              {{ groom.father_name }} &amp; {{ groom.mother_name }}
            </p>
            <p class="text-xs text-[#7A6A5C] max-w-xs mx-auto pt-1 leading-relaxed">
              {{ groom.bio }}
            </p>
            <p v-if="groom.instagram" class="text-xs font-semibold text-[#5F6F52] pt-1">
              {{ groom.instagram }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
