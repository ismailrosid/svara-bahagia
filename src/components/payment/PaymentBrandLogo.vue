<script setup lang="ts">
import type { PaymentMethod } from '@/types/commerce'

defineProps<{
  method: Pick<PaymentMethod, 'code' | 'name' | 'logo'>
  compact?: boolean
}>()
</script>

<template>
  <div
    :class="[
      'inline-flex items-center justify-center bg-white border border-[#F48FB1]/30 select-none overflow-hidden',
      compact ? 'h-9 px-3 rounded-xl min-w-[78px]' : 'h-11 px-4 rounded-2xl min-w-[104px] shadow-xs',
    ]"
    :title="method.name"
  >
    <!-- Backend-provided logo URL if available -->
    <img
      v-if="method.logo"
      :src="method.logo"
      :alt="method.name"
      class="max-h-6 w-auto object-contain"
    />

    <!-- BCA -->
    <svg
      v-else-if="method.code === 'bank_bca'"
      viewBox="0 0 90 28"
      class="h-5 w-auto"
      aria-label="BCA"
    >
      <circle cx="14" cy="14" r="10" fill="#0066AE" />
      <path d="M9 14c0-3 2.2-5 5-5s5 2 5 5-2.2 5-5 5-5-2-5-5z" fill="#fff" opacity="0.28" />
      <text x="29" y="20" font-family="Poppins, sans-serif" font-weight="800" font-style="italic" font-size="16" fill="#0066AE">
        BCA
      </text>
    </svg>

    <!-- Mandiri -->
    <svg
      v-else-if="method.code === 'bank_mandiri'"
      viewBox="0 0 100 28"
      class="h-5 w-auto"
      aria-label="Mandiri"
    >
      <path d="M52 7c6-4 12-4 17 0 4 3 8 3 12 0" fill="none" stroke="#FFB703" stroke-width="3" stroke-linecap="round" />
      <text x="8" y="22" font-family="Poppins, sans-serif" font-weight="700" font-size="15" fill="#003D79">
        mandiri
      </text>
    </svg>

    <!-- BRI -->
    <svg
      v-else-if="method.code === 'bank_bri'"
      viewBox="0 0 98 28"
      class="h-5 w-auto"
      aria-label="BRI"
    >
      <rect x="4" y="6" width="16" height="16" rx="3" fill="#00529C" />
      <path d="M8 10h6a2.5 2.5 0 0 1 0 5H8v-5zm0 5h6.5a2.5 2.5 0 0 1 0 4H8v-4z" fill="#fff" />
      <text x="24" y="19" font-family="Poppins, sans-serif" font-weight="800" font-size="12" fill="#00529C">
        BANK BRI
      </text>
    </svg>

    <!-- BNI -->
    <svg
      v-else-if="method.code === 'bank_bni'"
      viewBox="0 0 86 28"
      class="h-5 w-auto"
      aria-label="BNI"
    >
      <rect x="6" y="6" width="16" height="16" rx="3" fill="#F15A22" />
      <path d="M9 18l8-8M9 10l8 8" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      <text x="28" y="20" font-family="Poppins, sans-serif" font-weight="800" font-size="16" fill="#005E6A">
        BNI
      </text>
    </svg>

    <!-- QRIS -->
    <svg
      v-else-if="method.code === 'qris_dynamic'"
      viewBox="0 0 88 28"
      class="h-5 w-auto"
      aria-label="QRIS"
    >
      <rect x="6" y="6" width="15" height="15" rx="2" fill="none" stroke="#1F2937" stroke-width="2" />
      <rect x="10" y="10" width="7" height="7" fill="#E11D48" />
      <text x="26" y="20" font-family="Poppins, sans-serif" font-weight="800" font-size="15" fill="#1F2937">
        QRIS
      </text>
    </svg>

    <!-- GoPay -->
    <svg
      v-else-if="method.code === 'ewallet_gopay'"
      viewBox="0 0 96 28"
      class="h-5 w-auto"
      aria-label="GoPay"
    >
      <circle cx="15" cy="14" r="8" fill="#00AED6" />
      <circle cx="15" cy="14" r="3" fill="#fff" />
      <text x="28" y="19" font-family="Poppins, sans-serif" font-weight="700" font-size="14" fill="#1F2937">
        gopay
      </text>
    </svg>

    <!-- OVO -->
    <svg
      v-else-if="method.code === 'ewallet_ovo'"
      viewBox="0 0 80 28"
      class="h-5 w-auto"
      aria-label="OVO"
    >
      <text x="14" y="21" font-family="Poppins, sans-serif" font-weight="800" font-size="19" letter-spacing="1.5" fill="#4C3494">
        OVO
      </text>
    </svg>

    <!-- DANA -->
    <svg
      v-else-if="method.code === 'ewallet_dana'"
      viewBox="0 0 92 28"
      class="h-5 w-auto"
      aria-label="DANA"
    >
      <circle cx="14" cy="14" r="8" fill="#118EEA" />
      <path d="M10 13c2.5-1.5 5.5-1.5 8 0v3c-2.5 1-5.5 1-8 0v-3z" fill="#fff" />
      <text x="27" y="19" font-family="Poppins, sans-serif" font-weight="800" font-size="14" letter-spacing="0.8" fill="#118EEA">
        DANA
      </text>
    </svg>

    <!-- ShopeePay -->
    <svg
      v-else-if="method.code === 'ewallet_shopeepay'"
      viewBox="0 0 105 28"
      class="h-5 w-auto"
      aria-label="ShopeePay"
    >
      <rect x="6" y="6" width="16" height="16" rx="3" fill="#EE4D2D" />
      <text x="10.5" y="18" font-family="Poppins, sans-serif" font-weight="800" font-size="11" fill="#fff">
        S
      </text>
      <text x="27" y="19" font-family="Poppins, sans-serif" font-weight="700" font-size="13" fill="#EE4D2D">
        ShopeePay
      </text>
    </svg>

    <!-- Midtrans -->
    <svg
      v-else-if="method.code === 'gateway_midtrans'"
      viewBox="0 0 106 28"
      class="h-5 w-auto"
      aria-label="Midtrans"
    >
      <rect x="6" y="8" width="4" height="12" rx="2" fill="#002855" />
      <rect x="12" y="5" width="4" height="18" rx="2" fill="#00AEEF" />
      <rect x="18" y="8" width="4" height="12" rx="2" fill="#002855" />
      <text x="28" y="19" font-family="Poppins, sans-serif" font-weight="700" font-size="13" fill="#002855">
        midtrans
      </text>
    </svg>

    <!-- Xendit -->
    <svg
      v-else-if="method.code === 'gateway_xendit'"
      viewBox="0 0 92 28"
      class="h-5 w-auto"
      aria-label="Xendit"
    >
      <path d="M8 8l10 12M18 8L8 20" stroke="#4F46E5" stroke-width="3" stroke-linecap="round" />
      <text x="25" y="19" font-family="Poppins, sans-serif" font-weight="700" font-size="14" fill="#1E293B">
        xendit
      </text>
    </svg>

    <!-- Fallback -->
    <span v-else class="text-xs font-bold text-[#392B38]">
      {{ method.name }}
    </span>
  </div>
</template>
