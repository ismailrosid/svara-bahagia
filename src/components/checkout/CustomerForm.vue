<script setup lang="ts">
import type { CustomerInfo } from '@/types/commerce'
import { User, Phone, Mail, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{
  modelValue: CustomerInfo
  errors: Partial<Record<keyof CustomerInfo, string>>
}>()

const emit = defineEmits<{
  'update:modelValue': [val: CustomerInfo]
  next: []
}>()

const updateField = (key: keyof CustomerInfo, value: string) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  })
}
</script>

<template>
  <form
    class="rounded-[28px] bg-white border border-[#392B38]/10 p-6 sm:p-8 shadow-xs space-y-6"
    @submit.prevent="emit('next')"
  >
    <div>
      <span class="text-xs font-semibold uppercase tracking-widest text-[#F48FB1]">
        Langkah 1 dari 3
      </span>
      <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38] mt-1">
        Informasi Pemesan
      </h2>
      <p class="text-sm text-[#806B77] mt-1">
        Data ini digunakan untuk mengirimkan tautan undangan, invoice, dan pembaruan status pesananmu.
      </p>
    </div>

    <div class="space-y-4">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Nama Lengkap <span class="text-[#F48FB1]">*</span>
        </label>
        <div class="relative">
          <User class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            :value="modelValue.full_name"
            type="text"
            placeholder="Contoh: Nadia Putri Prameswari"
            class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
            :class="errors.full_name ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
            @input="updateField('full_name', ($event.target as HTMLInputElement).value)"
          />
        </div>
        <p v-if="errors.full_name" class="mt-1.5 text-xs text-red-500 font-medium">
          {{ errors.full_name }}
        </p>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Nomor WhatsApp Aktif <span class="text-[#F48FB1]">*</span>
        </label>
        <div class="relative">
          <Phone class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            :value="modelValue.whatsapp"
            type="tel"
            placeholder="Contoh: 081234567890"
            class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
            :class="errors.whatsapp ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
            @input="updateField('whatsapp', ($event.target as HTMLInputElement).value)"
          />
        </div>
        <p v-if="errors.whatsapp" class="mt-1.5 text-xs text-red-500 font-medium">
          {{ errors.whatsapp }}
        </p>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Alamat Email <span class="text-[#F48FB1]">*</span>
        </label>
        <div class="relative">
          <Mail class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            :value="modelValue.email"
            type="email"
            placeholder="Contoh: nadia@email.com"
            class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
            :class="errors.email ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
            @input="updateField('email', ($event.target as HTMLInputElement).value)"
          />
        </div>
        <p v-if="errors.email" class="mt-1.5 text-xs text-red-500 font-medium">
          {{ errors.email }}
        </p>
      </div>
    </div>

    <div class="pt-2 flex justify-end">
      <button
        type="submit"
        class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#392B38] text-[#FFF8F0] text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors shadow-studio cursor-pointer"
      >
        Lanjut ke Detail Acara
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>
  </form>
</template>
