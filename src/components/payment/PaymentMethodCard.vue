<script setup lang="ts">
import type { PaymentMethod } from '@/types/commerce'
import { formatRupiah } from '@/utils/formatters'
import PaymentBrandLogo from './PaymentBrandLogo.vue'
import { CheckCircle2 } from 'lucide-vue-next'

const props = defineProps<{
  method: PaymentMethod
  selected: boolean
}>()

const emit = defineEmits<{
  select: [method: PaymentMethod]
}>()

const isDisabled = !props.method.is_active || props.method.is_available === false
</script>

<template>
  <button
    type="button"
    :disabled="isDisabled"
    :class="[
      'w-full text-left rounded-2xl p-4 border transition-all duration-250 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3',
      isDisabled
        ? 'bg-[#FFF8F0]/40 border-[#392B38]/8 opacity-55 cursor-not-allowed'
        : selected
          ? 'bg-[#FFF0F5]/75 border-[#F48FB1] ring-2 ring-[#F48FB1]/40 shadow-xs cursor-pointer'
          : 'bg-white border-[#392B38]/12 hover:border-[#F48FB1]/60 hover:bg-[#FFF8F0]/60 cursor-pointer',
    ]"
    @click="!isDisabled && emit('select', method)"
  >
    <div class="flex items-start sm:items-center gap-3 min-w-0 flex-1">
      <PaymentBrandLogo :method="method" compact class="shrink-0 mt-0.5 sm:mt-0" />

      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span class="font-semibold text-sm text-[#392B38] leading-snug">
            {{ method.name }}
          </span>
          <span
            v-if="isDisabled"
            class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#392B38]/10 text-[#806B77]"
          >
            Tidak Tersedia
          </span>
          <span
            v-else-if="method.badge_text"
            class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFE082]/60 text-[#392B38]"
          >
            {{ method.badge_text }}
          </span>
        </div>
        <p class="text-xs text-[#806B77] line-clamp-2 sm:truncate mt-0.5">
          {{ method.description }}
        </p>
      </div>
    </div>

    <div class="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-[#392B38]/8 w-full sm:w-auto">
      <span class="sm:hidden text-[11px] text-[#806B77]">Biaya layanan</span>
      <div class="flex items-center gap-2 sm:gap-3">
        <div class="text-right">
          <span class="block text-xs font-semibold text-[#392B38]">
            {{ method.admin_fee > 0 ? `+${formatRupiah(method.admin_fee)}` : 'Gratis' }}
          </span>
          <span class="hidden sm:block text-[10px] text-[#806B77]">Biaya layanan</span>
        </div>
        <CheckCircle2
          v-if="selected"
          class="w-5 h-5 text-[#F48FB1] shrink-0"
        />
      </div>
    </div>
  </button>
</template>
