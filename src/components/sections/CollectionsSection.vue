<script setup lang="ts">
import { computed, onMounted } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import PhoneMockup from '@/components/ui/PhoneMockup.vue'
import { EVENT_CATEGORIES, CATEGORY_LABELS } from '@/data/mockData'
import { usePublicContent } from '@/composables/usePublicContent'
import type { EventCategory, InvitationCollection } from '@/types'
import { Eye, Sparkles } from 'lucide-vue-next'

const props = defineProps<{
  activeCategory: EventCategory
}>()

const emit = defineEmits<{
  'update:activeCategory': [category: EventCategory]
  previewCollection: [item: InvitationCollection]
}>()

const { collections, loadPublicContent } = usePublicContent()
onMounted(() => {
  loadPublicContent()
})

const filteredCollections = computed(() => {
  if (props.activeCategory === 'All') return collections.value
  return collections.value.filter((c) => c.category === props.activeCategory)
})
</script>

<template>
  <section id="collections" class="relative py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="gs-reveal mb-10">
        <SectionHeader
          eyebrow="Koleksi Undangan"
          title="Temukan Desain yang Paling Mewakili Momenmu."
          subtitle="Coba Preview koleksi undangan digital unggulan kami langsung di tampilan ponsel—rapi, emosional, dan praktis dibagikan."
          accent-color="#C7B9F5"
        />
      </div>

      <!-- Category Filter Pills -->
      <div class="gs-reveal flex flex-wrap items-center justify-center gap-2.5 mb-12">
        <button
          v-for="cat in EVENT_CATEGORIES"
          :key="cat"
          type="button"
          :class="[
            'px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-250 cursor-pointer border',
            activeCategory === cat
              ? 'bg-[#392B38] text-[#FFF8F0] border-[#392B38] shadow-studio'
              : 'bg-white/80 text-[#392B38] border-[#392B38]/12 hover:border-[#F48FB1] hover:bg-[#FFF0F5]',
          ]"
          @click="emit('update:activeCategory', cat)"
        >
          {{ CATEGORY_LABELS[cat] }}
        </button>
      </div>

      <!-- Collections Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="item in filteredCollections"
          :key="item.id"
          class="group rounded-[28px] bg-white border border-[#392B38]/8 p-6 sm:p-7 shadow-xs hover:shadow-studio-hover transition-all duration-400 flex flex-col items-center text-center"
        >
          <!-- Badge & Category -->
          <div class="w-full flex items-center justify-between mb-5">
            <span
              class="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#FFF8F0] text-[#392B38] border border-[#392B38]/10"
            >
              {{ item.category }}
            </span>
            <span
              v-if="item.badge"
              class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FFE082]/60 text-[#392B38]"
            >
              <Sparkles class="w-3 h-3" />
              {{ item.badge }}
            </span>
          </div>

          <!-- Catalogue Thumbnail from Template Studio inside Smartphone Frame OR Fallback PhoneMockup -->
          <div class="my-2 group-hover:-translate-y-2 transition-transform duration-500">
            <div
              v-if="item.thumbnailUrl"
              class="relative mx-auto rounded-[28px] p-2 bg-[#392B38] shadow-studio w-[215px] h-[410px]"
            >
              <!-- Speaker Notch -->
              <div
                class="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#392B38] rounded-full z-20 flex items-center justify-center pointer-events-none"
              >
                <span class="w-6 h-1 rounded-full bg-white/20" />
              </div>

              <div class="w-full h-full rounded-[22px] overflow-hidden bg-[#FFF8F0]">
                <img
                  :src="item.thumbnailUrl"
                  :alt="item.title"
                  class="w-full h-full object-cover object-top block"
                />
              </div>
            </div>
            <PhoneMockup v-else :item="item" compact />
          </div>

          <!-- Info -->
          <div class="mt-5 space-y-1.5">
            <h3 class="font-serif text-2xl font-bold text-[#392B38]">
              {{ item.title }}
            </h3>
            <p class="text-xs font-medium text-[#806B77]">
              {{ item.subtitle }}
            </p>
          </div>

          <!-- Actions -->
          <div class="mt-5 w-full flex items-center justify-center gap-2.5">
            <button
              type="button"
              class="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#392B38] text-[#FFF8F0] text-xs sm:text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors cursor-pointer"
              @click="emit('previewCollection', item)"
            >
              <Eye class="w-4 h-4" />
              Lihat Preview
            </button>

            <router-link
              v-if="item.previewRoute"
              :to="item.previewRoute"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Live
            </router-link>

            <router-link
              v-else-if="item.category === 'Wedding'"
              to="/invitation/mulyo?to=Nadia+%26+Rafi"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Mulyo
            </router-link>

            <router-link
              v-else-if="item.category === 'Engagement'"
              :to="`/invitation/engagement/${item.id === 'our-beginning' || item.id === 'family-gathering' ? item.id : 'the-promise'}`"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Live
            </router-link>

            <router-link
              v-else-if="item.category === 'Anniversary'"
              to="/invitation/news?to=Sinta+%26+Arman"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo News
            </router-link>

            <router-link
              v-else-if="item.category === 'Special Events'"
              to="/invitation/garden-jam?to=Tara+%26+Arjuna"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Garden
            </router-link>

            <router-link
              v-else-if="item.category === 'Birthday'"
              :to="`/invitation/birthday/${item.id === 'birthday-bash' || item.id === 'golden-moments' ? item.id : 'happy-little-day'}`"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Live
            </router-link>

            <router-link
              v-else-if="item.category === 'Khitanan'"
              :to="`/invitation/khitanan/${item.id === 'barakah-moment' || item.id === 'festive-family' ? item.id : 'little-muslim'}`"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Live
            </router-link>

            <router-link
              v-else-if="item.category === 'Aqiqah'"
              :to="`/invitation/aqiqah/${item.id === 'barakah-of-life' || item.id === 'warm-family-moments' ? item.id : 'little-blessing'}`"
              class="py-3 px-4 rounded-full border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] hover:bg-[#FFF0F5] transition-colors whitespace-nowrap"
            >
              Demo Live
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
