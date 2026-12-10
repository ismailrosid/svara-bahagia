<script setup lang="ts">
import { computed } from 'vue'
import type { PaymentStatusType } from '@/types/commerce'
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Hourglass,
} from 'lucide-vue-next'

const props = defineProps<{
  status: PaymentStatusType
}>()

const statusMeta = computed(() => {
  switch (props.status) {
    case 'paid':
      return {
        label: 'Pembayaran Berhasil',
        desc: 'Pembayaran telah terkonfirmasi. Tim SVARA BAHAGIA segera memproses undanganmu.',
        bg: 'bg-[#B8E0D2]/45',
        border: 'border-[#B8E0D2]',
        icon: CheckCircle2,
      }
    case 'pending':
      return {
        label: 'Menunggu Verifikasi',
        desc: 'Bukti pembayaranmu sedang diperiksa oleh tim kami.',
        bg: 'bg-[#FFE082]/45',
        border: 'border-[#FFE082]',
        icon: Hourglass,
      }
    case 'waiting_for_payment':
      return {
        label: 'Menunggu Pembayaran',
        desc: 'Silakan selesaikan pembayaran sesuai metode yang kamu pilih.',
        bg: 'bg-[#C7B9F5]/35',
        border: 'border-[#C7B9F5]',
        icon: Clock,
      }
    case 'failed':
      return {
        label: 'Pembayaran Gagal',
        desc: 'Transaksi tidak dapat diproses. Silakan coba lagi atau pilih metode lain.',
        bg: 'bg-red-100',
        border: 'border-red-300',
        icon: XCircle,
      }
    case 'expired':
      return {
        label: 'Pembayaran Kedaluwarsa',
        desc: 'Batas waktu pembayaran telah berakhir.',
        bg: 'bg-[#FFAB91]/35',
        border: 'border-[#FFAB91]',
        icon: AlertTriangle,
      }
    case 'cancelled':
      return {
        label: 'Pesanan Dibatalkan',
        desc: 'Transaksi pembayaran ini telah dibatalkan.',
        bg: 'bg-[#392B38]/10',
        border: 'border-[#392B38]/20',
        icon: XCircle,
      }
    case 'refunded':
      return {
        label: 'Dana Dikembalikan',
        desc: 'Dana pembayaran telah dikembalikan (Refunded).',
        bg: 'bg-[#C7B9F5]/30',
        border: 'border-[#C7B9F5]',
        icon: RotateCcw,
      }
  }
})
</script>

<template>
  <div
    :class="[
      'rounded-2xl border p-5 flex items-start gap-4',
      statusMeta.bg,
      statusMeta.border,
    ]"
  >
    <div class="w-11 h-11 rounded-xl bg-white/85 flex items-center justify-center shrink-0">
      <component :is="statusMeta.icon" class="w-5 h-5 text-[#392B38]" />
    </div>
    <div>
      <h3 class="font-serif text-xl font-bold text-[#392B38]">
        {{ statusMeta.label }}
      </h3>
      <p class="text-xs sm:text-sm text-[#392B38]/80 mt-0.5 leading-relaxed">
        {{ statusMeta.desc }}
      </p>
    </div>
  </div>
</template>
