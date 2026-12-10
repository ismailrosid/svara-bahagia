<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import InquiryModal from '@/components/ui/InquiryModal.vue'

const route = useRoute()
const isStandalone = computed(() => Boolean(route.meta.standaloneLayout))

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
  <router-view v-if="isStandalone" />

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
