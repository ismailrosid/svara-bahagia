<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import MainLayout from '@/layouts/MainLayout.vue'
import InquiryModal from '@/components/ui/InquiryModal.vue'

const route = useRoute()
const router = useRouter()
const isStandalone = computed(() => Boolean(route.meta.standaloneLayout))

const isEmbedded = computed(
  () => route.query.embed === '1' || route.query.screenshot === '1'
)

const showDemoBackButton = computed(
  () =>
    isStandalone.value &&
    (route.path.startsWith('/invitation/') || route.path.startsWith('/template-preview/')) &&
    !isEmbedded.value
)

function handleDemoBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/#collections')
  }
}

const inquiryOpen = ref(false)
const inquiryCategory = ref<string | undefined>(undefined)
const inquiryDesign = ref<string | undefined>(undefined)

const openInquiry = (payload?: { category?: string; design?: string }) => {
  inquiryCategory.value = payload?.category
  inquiryDesign.value = payload?.design
  inquiryOpen.value = true
}
</script>

<template>
  <template v-if="isStandalone">
    <button
      v-if="showDemoBackButton"
      type="button"
      class="fixed top-3.5 left-3.5 z-[999] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#392B38]/15 text-[#392B38] text-xs font-semibold shadow-md hover:bg-[#392B38] hover:text-[#FFF8F0] transition-colors cursor-pointer"
      @click="handleDemoBack"
    >
      <ArrowLeft class="w-3.5 h-3.5" />
      <span>Kembali</span>
    </button>
    <router-view />
  </template>

  <MainLayout v-else @open-inquiry="openInquiry()">
    <router-view @open-inquiry="openInquiry" />
  </MainLayout>

  <InquiryModal
    :is-open="inquiryOpen"
    :initial-category="inquiryCategory"
    :initial-design="inquiryDesign"
    @close="inquiryOpen = false"
  />
</template>
