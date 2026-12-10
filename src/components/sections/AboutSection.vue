<script setup lang="ts">
import { onMounted } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { Flower2, Sparkles, HeartHandshake } from 'lucide-vue-next'
import { usePublicContent } from '@/composables/usePublicContent'

const { about, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})
</script>

<template>
  <section id="about" class="relative py-20 sm:py-28 overflow-hidden">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Left: Editorial Layered Visual Composition -->
        <div class="lg:col-span-6 relative gs-reveal">
          <div class="relative max-w-md mx-auto lg:mx-0">
            <!-- Decorative organic background shape -->
            <div
              class="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#F48FB1]/25 via-[#FFE082]/25 to-[#B8E0D2]/30 -rotate-3 pointer-events-none"
            />

            <!-- Main Editorial Studio Card -->
            <div
              class="relative rounded-[28px] bg-white p-7 sm:p-9 shadow-studio border border-[#392B38]/8"
            >
              <div class="flex items-center justify-between mb-6">
                <span
                  class="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#FFF0F5] text-[#392B38] border border-[#F48FB1]/40"
                >
                  Filosofi Studio
                </span>
                <Flower2 class="w-7 h-7 text-[#F48FB1] animate-float-gentle" />
              </div>

              <!-- Stylized Editorial Invitation Moodboard -->
              <div
                class="rounded-2xl p-6 bg-gradient-to-br from-[#FFF8F0] via-[#FFF0F5] to-[#F6F3FE] border border-[#F48FB1]/25 text-center space-y-3"
              >
                <p class="text-[11px] uppercase tracking-[0.25em] text-[#806B77]">
                  Svara Bahagia
                </p>
                <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38] italic">
                  Dirancang dengan Hati &amp; Kehangatan
                </h3>
                <p class="text-xs sm:text-sm text-[#806B77] leading-relaxed">
                  Perpaduan tipografi editorial modern dan visual 3D perayaan yang ceria.
                </p>
                <div class="pt-2 flex justify-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#F48FB1]" />
                  <span class="w-6 h-6 rounded-full bg-[#FFAB91]" />
                  <span class="w-6 h-6 rounded-full bg-[#FFE082]" />
                  <span class="w-6 h-6 rounded-full bg-[#C7B9F5]" />
                  <span class="w-6 h-6 rounded-full bg-[#B8E0D2]" />
                </div>
              </div>

              <!-- Overlapping Floating Mini Card -->
              <div
                class="mt-6 sm:mt-0 sm:absolute sm:-bottom-7 sm:-right-8 rounded-2xl bg-[#392B38] text-[#FFF8F0] p-4 sm:p-5 shadow-studio max-w-[230px]"
              >
                <div class="flex items-center gap-2 text-[#FFE082] text-xs font-semibold mb-1">
                  <Sparkles class="w-4 h-4" />
                  <span>Setiap Detail Berarti</span>
                </div>
                <p class="text-xs text-[#FFF8F0]/80 leading-relaxed">
                  Animasi halus, informasi acara yang jelas, dan cerita hangat di setiap tautan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Brand Story & Creative Philosophy -->
        <div class="lg:col-span-6 space-y-6 gs-reveal">
          <SectionHeader
            eyebrow="Tentang SVARA BAHAGIA"
            :title="about.title"
            align="left"
            accent-color="#FFAB91"
          />

          <p class="text-base sm:text-lg text-[#392B38]/85 leading-relaxed">
            {{ about.description }}
          </p>

          <p class="text-sm sm:text-base text-[#806B77] leading-relaxed">
            {{ about.story }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div class="p-5 rounded-2xl bg-white border border-[#392B38]/8 shadow-xs">
              <div class="w-10 h-10 rounded-xl bg-[#FFF0F5] flex items-center justify-center mb-3">
                <HeartHandshake class="w-5 h-5 text-[#F48FB1]" />
              </div>
              <h4 class="font-serif text-lg font-bold text-[#392B38]">Cerita yang Personal</h4>
              <p class="text-xs text-[#806B77] mt-1 leading-relaxed">
                Setiap undangan dirancang menyesuaikan karakter, palet warna, dan suasana acaramu.
              </p>
            </div>

            <div class="p-5 rounded-2xl bg-white border border-[#392B38]/8 shadow-xs">
              <div class="w-10 h-10 rounded-xl bg-[#F1FAF6] flex items-center justify-center mb-3">
                <Sparkles class="w-5 h-5 text-[#392B38]" />
              </div>
              <h4 class="font-serif text-lg font-bold text-[#392B38]">Praktis Dibagikan</h4>
              <p class="text-xs text-[#806B77] mt-1 leading-relaxed">
                Tampilan nyaman di semua perangkat, ringan dibuka, lengkap dengan RSVP dan peta lokasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
