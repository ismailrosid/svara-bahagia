<script setup lang="ts">
defineProps<{
  brideNickname: string
  groomNickname: string
  weddingDate: string
  photoUrl: string
  closingMessage: string
}>()
</script>

<template>
  <footer class="py-24 sm:py-32 px-4 sm:px-8 bg-[#171717] text-[#F8F7F3]">
    <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center seomra-reveal">
      <!-- Editorial Photo -->
      <div class="md:col-span-5 flex justify-center">
        <div class="w-56 sm:w-full max-w-xs aspect-[4/5] p-2 border border-[#DED7CC]/30 bg-[#292929]">
          <img
            :src="photoUrl"
            :alt="`${brideNickname} & ${groomNickname}`"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Editorial Closing Typography -->
      <div class="md:col-span-7 text-center md:text-left space-y-5">
        <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A99B8B]">
          Terima Kasih
        </p>

        <h2 class="font-serif text-4xl sm:text-6xl font-semibold text-[#F8F7F3]">
          {{ brideNickname }}
          <span class="italic font-normal text-[#A99B8B]">&amp;</span>
          {{ groomNickname }}
        </h2>

        <p class="text-sm sm:text-base leading-relaxed text-[#DED7CC] max-w-xl">
          {{ closingMessage }}
        </p>

        <p class="font-serif italic text-base text-[#A99B8B]">
          “Two stories, one timeless space.”
        </p>

        <div class="pt-4 border-t border-[#DED7CC]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] uppercase tracking-[0.24em] text-[#A99B8B]">
          <span>{{ weddingDate }}</span>
          <span>SVARA BAHAGIA • Seomra</span>
        </div>
      </div>
    </div>
  </footer>
</template>
