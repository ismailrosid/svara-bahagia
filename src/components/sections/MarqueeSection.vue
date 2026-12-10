<script setup lang="ts">
const items = [
  'RAYAKAN CINTA',
  'BAGIKAN KEBAHAGIAAN',
  'CIPTAKAN KENANGAN',
  'EVERY CELEBRATION DESERVES TO BE SPECIAL',
]
</script>

<template>
  <section
    aria-label="Celebration Marquee"
    class="relative py-4 sm:py-5 bg-[#392B38] text-[#FFF8F0] overflow-hidden border-y border-[#F48FB1]/30"
  >
    <div class="animate-marquee select-none">
      <div
        v-for="loop in 4"
        :key="loop"
        class="flex items-center shrink-0"
      >
        <template v-for="(phrase, idx) in items" :key="`${loop}-${idx}`">
          <span
            class="font-serif text-sm sm:text-base md:text-lg font-semibold tracking-[0.18em] px-5 sm:px-7 text-[#FFF8F0]"
          >
            {{ phrase }}
          </span>
          <span class="text-[#F48FB1] text-lg" aria-hidden="true">•</span>
        </template>
      </div>
    </div>
  </section>
</template>
