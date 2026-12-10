<script setup lang="ts">
import type { EventCategoryRecord, EventOrderInfo } from '@/types/commerce'
import { Calendar, MapPin, Sparkles, ArrowLeft, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{
  modelValue: EventOrderInfo
  categories: EventCategoryRecord[]
  loadingCategories?: boolean
  errors: Partial<Record<keyof EventOrderInfo, string>>
}>()

const emit = defineEmits<{
  'update:modelValue': [val: EventOrderInfo]
  back: []
  next: []
}>()

const updateField = (key: keyof EventOrderInfo, value: string | number) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  })
}

const handleCategoryChange = (e: Event) => {
  const id = (e.target as HTMLSelectElement).value
  const found = props.categories.find((c) => String(c.id) === id)
  emit('update:modelValue', {
    ...props.modelValue,
    event_category_id: found ? found.id : '',
    event_category_name: found ? found.name : '',
  })
}
</script>

<template>
  <form
    class="rounded-[28px] bg-white border border-[#392B38]/10 p-6 sm:p-8 shadow-xs space-y-6"
    @submit.prevent="emit('next')"
  >
    <div>
      <span class="text-xs font-semibold uppercase tracking-widest text-[#FFAB91]">
        Langkah 2 dari 3
      </span>
      <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38] mt-1">
        Detail Acara Spesialmu
      </h2>
      <p class="text-sm text-[#806B77] mt-1">
        Lengkapi informasi acara agar tim SVARA BAHAGIA dapat menyiapkan desain yang paling sesuai.
      </p>
    </div>

    <div class="space-y-4">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Kategori Acara <span class="text-[#F48FB1]">*</span>
        </label>
        <select
          :value="String(modelValue.event_category_id)"
          :disabled="loadingCategories"
          class="w-full px-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
          :class="errors.event_category_id ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
          @change="handleCategoryChange"
        >
          <option value="" disabled>
            {{ loadingCategories ? 'Memuat kategori acara...' : 'Pilih kategori perayaan' }}
          </option>
          <option v-for="cat in categories" :key="cat.id" :value="String(cat.id)">
            {{ cat.name }}
          </option>
        </select>
        <p v-if="errors.event_category_id" class="mt-1.5 text-xs text-red-500 font-medium">
          {{ errors.event_category_id }}
        </p>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Nama Acara / Pasangan / Tuan Rumah <span class="text-[#F48FB1]">*</span>
        </label>
        <div class="relative">
          <Sparkles class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            :value="modelValue.event_name"
            type="text"
            placeholder="Contoh: Pernikahan Nadia & Rafi"
            class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
            :class="errors.event_name ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
            @input="updateField('event_name', ($event.target as HTMLInputElement).value)"
          />
        </div>
        <p v-if="errors.event_name" class="mt-1.5 text-xs text-red-500 font-medium">
          {{ errors.event_name }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
            Tanggal Acara <span class="text-[#F48FB1]">*</span>
          </label>
          <div class="relative">
            <Calendar class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              :value="modelValue.event_date"
              type="date"
              class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
              :class="errors.event_date ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
              @input="updateField('event_date', ($event.target as HTMLInputElement).value)"
            />
          </div>
          <p v-if="errors.event_date" class="mt-1.5 text-xs text-red-500 font-medium">
            {{ errors.event_date }}
          </p>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
            Lokasi / Kota Acara <span class="text-[#F48FB1]">*</span>
          </label>
          <div class="relative">
            <MapPin class="w-4 h-4 text-[#806B77] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              :value="modelValue.event_location"
              type="text"
              placeholder="Contoh: Glasshouse Garden, Jakarta"
              class="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0]/60 border text-sm text-[#392B38] focus:outline-none focus:bg-white transition-colors"
              :class="errors.event_location ? 'border-red-400' : 'border-[#392B38]/15 focus:border-[#F48FB1]'"
              @input="updateField('event_location', ($event.target as HTMLInputElement).value)"
            />
          </div>
          <p v-if="errors.event_location" class="mt-1.5 text-xs text-red-500 font-medium">
            {{ errors.event_location }}
          </p>
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
          Catatan Tambahan (Opsional)
        </label>
        <textarea
          :value="modelValue.notes"
          rows="3"
          placeholder="Nuansa warna favorit, lagu latar, atau permintaan khusus..."
          class="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0]/60 border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:bg-white focus:border-[#F48FB1] transition-colors"
          @input="updateField('notes', ($event.target as HTMLTextAreaElement).value)"
        />
      </div>
    </div>

    <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#392B38]/15 text-[#392B38] text-sm font-semibold hover:bg-[#FFF8F0] transition-colors cursor-pointer"
        @click="emit('back')"
      >
        <ArrowLeft class="w-4 h-4" />
        Kembali
      </button>

      <button
        type="submit"
        class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#392B38] text-[#FFF8F0] text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors shadow-studio cursor-pointer"
      >
        Lanjut ke Pembayaran
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>
  </form>
</template>
