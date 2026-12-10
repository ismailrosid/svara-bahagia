<script setup lang="ts">
import { ref } from 'vue'
import type { PaymentProofRecord } from '@/types/commerce'
import { UploadCloud, CheckCircle2, FileCheck } from 'lucide-vue-next'

defineProps<{
  existingProof?: PaymentProofRecord | null
  uploading?: boolean
}>()

const emit = defineEmits<{
  upload: [file: File]
}>()

const selectedFile = ref<File | null>(null)
const errorMsg = ref<string | null>(null)

const handleFileChange = (e: Event) => {
  errorMsg.value = null
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    errorMsg.value = 'Format file harus JPG, PNG, atau WebP.'
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    errorMsg.value = 'Ukuran file maksimal 5 MB.'
    return
  }

  selectedFile.value = file
}

const submitProof = () => {
  if (selectedFile.value) {
    emit('upload', selectedFile.value)
  }
}
</script>

<template>
  <div class="rounded-2xl bg-[#FFF8F0] border border-[#392B38]/12 p-5 space-y-4">
    <div class="flex items-center justify-between gap-2">
      <div>
        <h4 class="font-serif text-lg font-bold text-[#392B38]">
          Unggah Bukti Pembayaran
        </h4>
        <p class="text-xs text-[#806B77]">
          Format JPG, PNG, atau WebP (maks. 5 MB).
        </p>
      </div>
      <span
        v-if="existingProof"
        class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#B8E0D2]/70 text-[#392B38]"
      >
        <CheckCircle2 class="w-3.5 h-3.5" />
        {{
          existingProof.verification_status === 'verified'
            ? 'Terverifikasi'
            : 'Menunggu Verifikasi'
        }}
      </span>
    </div>

    <div
      v-if="existingProof"
      class="rounded-xl bg-white border border-[#392B38]/10 p-3.5 flex items-center gap-3 text-xs text-[#392B38]"
    >
      <FileCheck class="w-5 h-5 text-[#F48FB1] shrink-0" />
      <div class="min-w-0">
        <p class="font-semibold truncate">{{ existingProof.file_name }}</p>
        <p class="text-[#806B77]">
          Diunggah pada {{ new Date(existingProof.uploaded_at).toLocaleString('id-ID') }}
        </p>
      </div>
    </div>

    <label
      class="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#F48FB1]/50 bg-white/80 p-5 cursor-pointer hover:bg-white transition-colors"
    >
      <UploadCloud class="w-6 h-6 text-[#F48FB1]" />
      <span class="text-xs font-semibold text-[#392B38]">
        {{ selectedFile ? selectedFile.name : 'Pilih foto atau screenshot bukti transfer' }}
      </span>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        class="hidden"
        @change="handleFileChange"
      />
    </label>

    <p v-if="errorMsg" class="text-xs text-red-500 font-medium">
      {{ errorMsg }}
    </p>

    <button
      v-if="selectedFile"
      type="button"
      :disabled="uploading"
      class="w-full py-3 rounded-full bg-[#392B38] text-[#FFF8F0] text-xs sm:text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors disabled:opacity-50 cursor-pointer"
      @click="submitProof"
    >
      {{ uploading ? 'Mengunggah Bukti...' : 'Kirim Bukti Pembayaran' }}
    </button>
  </div>
</template>
