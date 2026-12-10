<script setup lang="ts">
import { AlertCircle, PackageOpen, RefreshCw } from 'lucide-vue-next'

defineProps<{
  isError?: boolean
  message?: string
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div
    class="max-w-xl mx-auto rounded-[28px] bg-white border border-[#F48FB1]/30 p-8 sm:p-10 text-center shadow-studio space-y-4"
  >
    <div
      class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center"
      :class="isError ? 'bg-[#FFAB91]/30' : 'bg-[#C7B9F5]/30'"
    >
      <AlertCircle v-if="isError" class="w-8 h-8 text-[#392B38]" />
      <PackageOpen v-else class="w-8 h-8 text-[#392B38]" />
    </div>

    <h3 class="font-serif text-2xl font-bold text-[#392B38]">
      {{ isError ? 'Gagal Memuat Paket Undangan' : 'Belum Ada Paket Tersedia' }}
    </h3>

    <p class="text-sm text-[#806B77] leading-relaxed">
      {{
        message ||
        (isError
          ? 'Terjadi kendala saat mengambil daftar paket. Silakan coba lagi beberapa saat lagi.'
          : 'Saat ini belum ada paket aktif untuk kategori ini. Coba pilih kategori lain atau muat ulang.')
      }}
    </p>

    <button
      type="button"
      class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#392B38] text-[#FFF8F0] text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors cursor-pointer"
      @click="emit('retry')"
    >
      <RefreshCw class="w-4 h-4" />
      Coba Lagi
    </button>
  </div>
</template>
