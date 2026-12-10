<script setup lang="ts">
import { onMounted } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { usePublicContent } from '@/composables/usePublicContent'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star, Quote } from 'lucide-vue-next'

const modules = [Pagination, Autoplay]
const { testimonials, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})
</script>

<template>
  <section id="testimonials" class="relative py-20 sm:py-28 bg-white/55">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="gs-reveal mb-14">
        <SectionHeader
          eyebrow="Kata Mereka"
          title="Kebahagiaan Pelanggan Adalah Cerita Terbaik Kami."
          subtitle="Cerita hangat dari pasangan dan keluarga yang telah membagikan hari spesialnya bersama SVARA BAHAGIA."
          accent-color="#F48FB1"
        />
      </div>

      <div class="gs-reveal">
        <Swiper
          :modules="modules"
          :slides-per-view="1"
          :space-between="24"
          :pagination="{ clickable: true }"
          :autoplay="{ delay: 4800, disableOnInteraction: true }"
          :breakpoints="{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }"
          class="pb-12!"
        >
          <SwiperSlide v-for="t in testimonials" :key="t.id" class="h-auto">
            <article
              class="h-full rounded-[26px] bg-[#FFF8F0] p-7 border border-[#392B38]/8 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between mb-5">
                  <div class="flex items-center gap-1">
                    <Star
                      v-for="n in t.rating"
                      :key="n"
                      class="w-4 h-4 text-[#FFE082] fill-[#FFE082]"
                    />
                  </div>
                  <Quote class="w-6 h-6 text-[#F48FB1]/50" />
                </div>

                <p class="text-sm sm:text-base text-[#392B38]/90 leading-relaxed italic">
                  “{{ t.quote }}”
                </p>
              </div>

              <div class="mt-6 pt-5 border-t border-[#392B38]/10 flex items-center gap-3.5">
                <div
                  class="w-11 h-11 rounded-full flex items-center justify-center font-serif font-bold text-sm text-[#392B38] shrink-0"
                  :style="{ backgroundColor: t.avatarBg }"
                >
                  {{ t.avatarInitials }}
                </div>
                <div>
                  <h4 class="font-serif text-base font-bold text-[#392B38]">
                    {{ t.name }}
                  </h4>
                  <p class="text-xs text-[#806B77]">
                    {{ t.eventType }} • {{ t.highlight }}
                  </p>
                </div>
              </div>
            </article>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>
