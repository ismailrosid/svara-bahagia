<script lang="ts">
import { ref } from 'vue'

// Shared across all StudioSelect instances so only one dropdown can be open at a time
const activeDropdownUid = ref<symbol | null>(null)
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref as localRef, watch } from 'vue'
import { ChevronDown, Check, Loader2, Search } from 'lucide-vue-next'

export interface StudioSelectOption {
  value: string
  label: string
}

const props = defineProps<{
  modelValue: string
  options: StudioSelectOption[]
  placeholder?: string
  loading?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const uid = Symbol('StudioSelect')
const rootRef = localRef<HTMLElement | null>(null)
const searchQuery = localRef('')
const isOpen = computed(() => activeDropdownUid.value === uid)

const showSearch = computed(() => props.options.length > 5)

const filteredOptions = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter((o) => o.label.toLowerCase().includes(q))
})

const selectedLabel = computed(() => {
  const found = props.options.find((o) => o.value === props.modelValue)
  return found?.label || props.placeholder || 'Pilih...'
})

watch(isOpen, (open) => {
  if (!open) searchQuery.value = ''
})

function toggleOpen() {
  activeDropdownUid.value = isOpen.value ? null : uid
}

function selectOption(val: string) {
  emit('update:modelValue', val)
  activeDropdownUid.value = null
}

function handleClickOutside(e: MouseEvent) {
  if (isOpen.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    activeDropdownUid.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  if (activeDropdownUid.value === uid) {
    activeDropdownUid.value = null
  }
})
</script>

<template>
  <div ref="rootRef" class="relative w-full">
    <button
      type="button"
      class="w-full flex items-center justify-between gap-2 rounded-xl bg-[#FFF9F2] border px-3.5 py-2.5 text-left text-xs font-semibold text-[#322633] transition-colors cursor-pointer"
      :class="isOpen ? 'border-[#E98EAD] ring-2 ring-[#E98EAD]/20' : 'border-[#EEE5E1] hover:border-[#E98EAD]/70'"
      @click.stop="toggleOpen"
    >
      <span class="truncate">{{ selectedLabel }}</span>
      <Loader2 v-if="loading" class="w-4 h-4 text-[#E98EAD] animate-spin shrink-0" />
      <ChevronDown
        v-else
        class="w-4 h-4 text-[#827A7C] shrink-0 transition-transform duration-200"
        :class="{ 'rotate-180 text-[#E98EAD]': isOpen }"
      />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="isOpen"
        class="absolute left-0 right-0 mt-1.5 z-50 rounded-xl bg-white border border-[#EEE5E1] shadow-[0_16px_40px_-12px_rgba(50,38,51,0.2)] overflow-hidden"
        @click.stop
      >
        <!-- Search when options > 5 -->
        <div v-if="showSearch && !loading" class="p-2 border-b border-[#EEE5E1] bg-[#FFF9F2]/60">
          <div class="relative">
            <Search class="w-3.5 h-3.5 text-[#827A7C] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari pilihan..."
              class="w-full rounded-lg bg-white border border-[#EEE5E1] pl-8 pr-2.5 py-1.5 text-xs text-[#322633] focus:outline-none focus:border-[#E98EAD]"
            />
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="py-6 flex flex-col items-center justify-center gap-2 text-xs text-[#827A7C]">
          <Loader2 class="w-5 h-5 animate-spin text-[#E98EAD]" />
          <span>Memuat data...</span>
        </div>

        <!-- Empty Search State -->
        <div v-else-if="filteredOptions.length === 0" class="py-5 px-3 text-center text-xs text-[#827A7C]">
          Tidak ada data yang cocok.
        </div>

        <!-- Options List -->
        <div v-else class="py-1.5 max-h-56 overflow-y-auto">
          <button
            v-for="opt in filteredOptions"
            :key="opt.value"
            type="button"
            class="w-full flex items-center justify-between gap-2 px-3.5 py-2 text-left text-xs transition-colors cursor-pointer"
            :class="
              opt.value === modelValue
                ? 'bg-[#322633] text-[#FFF9F2] font-semibold'
                : 'text-[#322633] hover:bg-[#FFF0F5]'
            "
            @click="selectOption(opt.value)"
          >
            <span class="truncate">{{ opt.label }}</span>
            <Check v-if="opt.value === modelValue" class="w-3.5 h-3.5 text-[#E98EAD] shrink-0" />
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
