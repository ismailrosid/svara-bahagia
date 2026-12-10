<script setup lang="ts">
import { ref } from 'vue'
import type { PaymentTransaction } from '@/types/commerce'
import { formatRupiah } from '@/utils/formatters'
import PaymentProofUpload from './PaymentProofUpload.vue'
import { Copy, Check, Building2 } from 'lucide-vue-next'

const props = defineProps<{
  transaction: PaymentTransaction
  uploadingProof?: boolean
}>()

const emit = defineEmits<{
  uploadProof: [file: File]
}>()

const copied = ref(false)

const copyAccountNumber = async () => {
  const acc = props.transaction.payment_method.account_number
  if (!acc) return
  try {
    await navigator.clipboard.writeText(acc.replace(/\s+/g, ''))
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    // ignore clipboard fallback
  }
}
</script>

<template>
  <div class="rounded-[24px] bg-white border border-[#392B38]/10 p-6 space-y-5 shadow-xs">
    <div class="flex items-center gap-3">
      <div class="w-11 h-11 rounded-xl bg-[#FFF0F5] flex items-center justify-center">
        <Building2 class="w-5 h-5 text-[#392B38]" />
      </div>
      <div>
        <h3 class="font-serif text-xl font-bold text-[#392B38]">
          Instruksi {{ transaction.payment_method.name }}
        </h3>
        <p class="text-xs text-[#806B77]">
          Silakan transfer sesuai nominal tepat hingga digit terakhir.
        </p>
      </div>
    </div>

    <div class="rounded-2xl bg-[#FFF8F0] border border-[#F48FB1]/30 p-5 space-y-3">
      <div class="flex items-center justify-between text-xs text-[#806B77]">
        <span>Atas Nama Rekening</span>
        <span class="font-semibold text-[#392B38]">
          {{ transaction.payment_method.account_name || 'PT Svara Bahagia Kreatif' }}
        </span>
      </div>

      <div class="flex items-center justify-between gap-3 pt-2 border-t border-[#392B38]/10">
        <div>
          <span class="block text-xs text-[#806B77]">Nomor Rekening Tujuan</span>
          <span class="font-mono text-lg sm:text-xl font-bold text-[#392B38]">
            {{ transaction.payment_method.account_number }}
          </span>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#392B38]/15 text-xs font-semibold text-[#392B38] hover:border-[#F48FB1] transition-colors cursor-pointer"
          @click="copyAccountNumber"
        >
          <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-600" />
          <Copy v-else class="w-3.5 h-3.5" />
          {{ copied ? 'Tersalin' : 'Salin' }}
        </button>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-[#392B38]/10">
        <span class="text-xs text-[#806B77]">Nominal Pembayaran</span>
        <span class="font-serif text-xl font-bold text-[#392B38]">
          {{ formatRupiah(transaction.amount) }}
        </span>
      </div>
    </div>

    <ol class="list-decimal list-inside space-y-1.5 text-xs text-[#806B77]">
      <li v-for="(step, i) in transaction.payment_method.instructions" :key="i">
        {{ step }}
      </li>
    </ol>

    <PaymentProofUpload
      :existing-proof="transaction.proof"
      :uploading="uploadingProof"
      @upload="emit('uploadProof', $event)"
    />
  </div>
</template>
