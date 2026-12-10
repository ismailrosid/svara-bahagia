<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import type { PaymentTransaction } from '@/types/commerce'
import { formatRupiah } from '@/utils/formatters'
import { QrCode, Clock } from 'lucide-vue-next'

const props = defineProps<{
  transaction: PaymentTransaction
}>()

const remainingText = ref('')
let timer: number | null = null

const updateCountdown = () => {
  if (!props.transaction.expired_at) {
    remainingText.value = '24 jam'
    return
  }
  const diff = new Date(props.transaction.expired_at).getTime() - Date.now()
  if (diff <= 0) {
    remainingText.value = 'Kedaluwarsa'
    return
  }
  const hrs = Math.floor(diff / (1000 * 60 * 60))
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const secs = Math.floor((diff % (1000 * 60)) / 1000)
  remainingText.value = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

onMounted(() => {
  updateCountdown()
  timer = window.setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if (timer !== null) clearInterval(timer)
})

// Deterministic 15x15 QR-like visual matrix derived from transaction reference
const qrCells = computed(() => {
  const seed = props.transaction.qris_payload || props.transaction.order_number
  const size = 15
  const cells: { x: number; y: number; active: boolean }[] = []
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inTopLeft = x < 4 && y < 4
      const inTopRight = x >= size - 4 && y < 4
      const inBottomLeft = x < 4 && y >= size - 4
      let active = false
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lx = x >= size - 4 ? x - (size - 4) : x
        const ly = y >= size - 4 ? y - (size - 4) : y
        active = lx === 0 || lx === 3 || ly === 0 || ly === 3 || (lx === 1 && ly === 1) || (lx === 2 && ly === 2)
      } else {
        const charCode = seed.charCodeAt((x * 7 + y * 13) % seed.length)
        active = (charCode + x + y) % 2 === 0
      }
      cells.push({ x, y, active })
    }
  }
  return cells
})
</script>

<template>
  <div class="rounded-[24px] bg-white border border-[#392B38]/10 p-6 text-center space-y-5 shadow-xs">
    <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F48FB1]/20 text-xs font-semibold text-[#392B38]">
      <QrCode class="w-3.5 h-3.5" />
      QRIS Dinamis SVARA BAHAGIA
    </div>

    <div>
      <p class="text-xs text-[#806B77]">Total yang Harus Dibayar</p>
      <p class="font-serif text-3xl font-bold text-[#392B38] mt-1">
        {{ formatRupiah(transaction.amount) }}
      </p>
    </div>

    <!-- QR Visual -->
    <div class="mx-auto w-52 h-52 p-4 rounded-3xl bg-[#FFF8F0] border border-[#F48FB1]/35 flex items-center justify-center shadow-xs">
      <svg viewBox="0 0 15 15" class="w-full h-full" role="img" aria-label="Kode QRIS Pembayaran">
        <rect
          v-for="cell in qrCells"
          :key="`${cell.x}-${cell.y}`"
          :x="cell.x"
          :y="cell.y"
          width="0.92"
          height="0.92"
          rx="0.15"
          :fill="cell.active ? '#392B38' : 'transparent'"
        />
      </svg>
    </div>

    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFE082]/45 text-xs font-semibold text-[#392B38]">
      <Clock class="w-3.5 h-3.5" />
      Batas waktu: {{ remainingText }}
    </div>

    <p class="text-xs text-[#806B77] max-w-sm mx-auto leading-relaxed">
      Scan kode QR di atas menggunakan aplikasi bank atau e-wallet yang mendukung QRIS.
    </p>
  </div>
</template>
