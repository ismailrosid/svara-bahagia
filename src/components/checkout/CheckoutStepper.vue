<script setup lang="ts">
import { Check } from 'lucide-vue-next'

defineProps<{
  currentStep: number
}>()

const steps = [
  { number: 1, label: 'Data Pemesan' },
  { number: 2, label: 'Detail Acara' },
  { number: 3, label: 'Pembayaran' },
]
</script>

<template>
  <nav aria-label="Tahapan Checkout" class="w-full">
    <ol class="flex items-center justify-between gap-2 sm:gap-4">
      <li
        v-for="(step, idx) in steps"
        :key="step.number"
        class="flex-1 flex items-center"
      >
        <div class="flex items-center gap-2.5 sm:gap-3">
          <span
            :class="[
              'w-9 h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shrink-0',
              currentStep > step.number
                ? 'bg-[#B8E0D2] text-[#392B38]'
                : currentStep === step.number
                  ? 'bg-[#392B38] text-[#FFF8F0] shadow-studio'
                  : 'bg-white border border-[#392B38]/15 text-[#806B77]',
            ]"
          >
            <Check v-if="currentStep > step.number" class="w-4 h-4" />
            <span v-else>{{ step.number }}</span>
          </span>
          <span
            :class="[
              'text-xs sm:text-sm font-semibold whitespace-nowrap',
              currentStep >= step.number ? 'text-[#392B38]' : 'text-[#806B77]',
            ]"
          >
            {{ step.label }}
          </span>
        </div>

        <div
          v-if="idx < steps.length - 1"
          class="hidden sm:block flex-1 h-0.5 mx-3 rounded-full"
          :class="currentStep > step.number ? 'bg-[#B8E0D2]' : 'bg-[#392B38]/10'"
        />
      </li>
    </ol>
  </nav>
</template>
