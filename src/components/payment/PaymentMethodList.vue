<script setup lang="ts">
import { computed } from 'vue'
import type { PaymentCategory, PaymentMethod } from '@/types/commerce'
import PaymentMethodCard from './PaymentMethodCard.vue'
import { AlertCircle, RefreshCw } from 'lucide-vue-next'

const props = defineProps<{
  methods: PaymentMethod[]
  selectedCode: string
  loading?: boolean
  error?: string | null
}>()

const emit = defineEmits<{
  select: [method: PaymentMethod]
  retry: []
}>()

const categoryTitles: Record<PaymentCategory, string> = {
  bank_transfer: 'Transfer Bank',
  qris: 'QRIS',
  e_wallet: 'E-Wallet',
  payment_gateway: 'Payment Gateway',
}

const categoryOrder: PaymentCategory[] = [
  'qris',
  'bank_transfer',
  'e_wallet',
  'payment_gateway',
]

const groupedMethods = computed(() => {
  return categoryOrder
    .map((cat) => ({
      category: cat,
      title: categoryTitles[cat],
      items: props.methods.filter((m) => m.category === cat),
    }))
    .filter((group) => group.items.length > 0)
})

const selectedMethod = computed(() =>
  props.methods.find((m) => m.code === props.selectedCode) || null
)
</script>

<template>
  <div class="space-y-6">
    <div>
      <h3 class="font-serif text-2xl font-bold text-[#392B38]">
        Pilih Metode Pembayaran
      </h3>
      <p class="text-sm text-[#806B77] mt-1">
        Gunakan metode pembayaran yang paling nyaman untuk menyelesaikan pesananmu.
      </p>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="space-y-3 animate-pulse">
      <div v-for="n in 4" :key="n" class="h-18 rounded-2xl bg-[#392B38]/8" />
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="rounded-2xl bg-[#FFAB91]/20 border border-[#FFAB91]/50 p-5 text-center space-y-3"
    >
      <AlertCircle class="w-6 h-6 text-[#392B38] mx-auto" />
      <p class="text-sm text-[#392B38] font-medium">{{ error }}</p>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#392B38] text-white text-xs font-semibold cursor-pointer"
        @click="emit('retry')"
      >
        <RefreshCw class="w-3.5 h-3.5" />
        Muat Ulang Metode
      </button>
    </div>

    <!-- Grouped Payment Cards -->
    <div v-else class="space-y-6">
      <div v-for="group in groupedMethods" :key="group.category" class="space-y-2.5">
        <h4 class="text-xs font-semibold uppercase tracking-wider text-[#806B77]">
          {{ group.title }}
        </h4>
        <div class="space-y-2.5">
          <PaymentMethodCard
            v-for="method in group.items"
            :key="method.code"
            :method="method"
            :selected="selectedCode === method.code"
            @select="emit('select', $event)"
          />
        </div>
      </div>

      <!-- Selected Instructions Preview -->
      <div
        v-if="selectedMethod"
        class="rounded-2xl bg-[#FFF8F0] border border-[#F48FB1]/35 p-4 space-y-2"
      >
        <p class="text-xs font-semibold uppercase tracking-wider text-[#392B38]">
          Petunjuk Pembayaran ({{ selectedMethod.name }})
        </p>
        <ol class="list-decimal list-inside space-y-1 text-xs text-[#806B77]">
          <li v-for="(step, idx) in selectedMethod.instructions" :key="idx">
            {{ step }}
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>
