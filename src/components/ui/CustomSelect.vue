<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ChevronDown, Check } from 'lucide-vue-next'

export interface SelectOption {
  value: string
  label: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string
    options: SelectOption[]
    placeholder?: string
    variant?: 'garden-jam' | 'mulyo' | 'timeless' | 'news' | 'agwk' | 'bolon' | 'roxane' | 'tegel' | 'mountains' | 'rupa-bali' | 'keshiki' | 'letters-bloom' | 'seomra' | 'whispering-dawn' | 'the-promise' | 'our-beginning' | 'family-gathering' | 'happy-little-day' | 'birthday-bash' | 'golden-moments' | 'little-muslim' | 'barakah-moment' | 'festive-family' | 'little-blessing' | 'barakah-of-life' | 'warm-family-moments'
  }>(),
  {
    placeholder: 'Pilih opsi',
    variant: 'garden-jam',
  }
)

const emit = defineEmits<{
  'update:modelValue': [val: string]
}>()

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const selectedLabel = computed(
  () => props.options.find((o) => o.value === props.modelValue)?.label || props.placeholder
)

const themeClasses = computed(() => {
  switch (props.variant) {
    case 'mulyo':
      return {
        trigger: 'rounded-2xl bg-white border-[#7C9070]/25 text-[#3D3028] focus:border-[#5F6F52]',
        menu: 'rounded-2xl bg-[#FAF6EF] border-[#7C9070]/30 shadow-[0_18px_40px_-14px_rgba(61,48,40,0.2)]',
        activeItem: 'bg-[#7C9070]/18 text-[#3D3028] font-semibold',
        hoverItem: 'hover:bg-[#7C9070]/10 text-[#3D3028]',
        checkColor: 'text-[#5F6F52]',
      }
    case 'timeless':
      return {
        trigger: 'rounded-2xl bg-[#FBF8F4] border-[#C8B098]/45 text-[#342622] focus:border-[#C9969D]',
        menu: 'rounded-2xl bg-[#FBF8F4] border-[#C8B098]/50 shadow-[0_18px_40px_-14px_rgba(52,38,34,0.2)]',
        activeItem: 'bg-[#F1E2DF] text-[#342622] font-semibold',
        hoverItem: 'hover:bg-[#F6EFE8] text-[#342622]',
        checkColor: 'text-[#C9969D]',
      }
    case 'news':
      return {
        trigger: 'rounded-none bg-[#FAF8F5] border-[#1A1817]/20 text-[#1A1817] focus:border-[#6E353B]',
        menu: 'rounded-none bg-[#FAF8F5] border-[#1A1817]/20 shadow-[0_18px_40px_-14px_rgba(26,24,23,0.22)]',
        activeItem: 'bg-[#F3EFEA] text-[#6E353B] font-semibold',
        hoverItem: 'hover:bg-[#F3EFEA] text-[#1A1817]',
        checkColor: 'text-[#6E353B]',
      }
    case 'mountains':
      return {
        trigger: 'rounded-2xl bg-[#FAF8F3] border-[#7F917B]/40 text-[#2B3E31] focus:border-[#2B3E31]',
        menu: 'rounded-2xl bg-[#FAF8F3] border-[#7F917B]/45 shadow-[0_18px_40px_-14px_rgba(43,62,49,0.2)]',
        activeItem: 'bg-[#7F917B]/20 text-[#2B3E31] font-semibold',
        hoverItem: 'hover:bg-[#ECEEEB] text-[#2B3E31]',
        checkColor: 'text-[#2B3E31]',
      }
    case 'tegel':
      return {
        trigger: 'rounded-xl bg-[#FAF4E8] border-[#C86446]/45 text-[#3B2922] focus:border-[#1F565E]',
        menu: 'rounded-xl bg-[#FAF4E8] border-[#C86446]/50 shadow-[0_18px_40px_-14px_rgba(59,41,34,0.24)]',
        activeItem: 'bg-[#1F565E]/15 text-[#1F565E] font-semibold',
        hoverItem: 'hover:bg-[#F2E7D3] text-[#3B2922]',
        checkColor: 'text-[#C86446]',
      }
    case 'roxane':
      return {
        trigger: 'rounded-lg bg-[#FDFCFA] border-[#181716]/25 text-[#181716] focus:border-[#5E232B]',
        menu: 'rounded-lg bg-[#FDFCFA] border-[#181716]/25 shadow-[0_18px_40px_-14px_rgba(24,23,22,0.22)]',
        activeItem: 'bg-[#E8D8D5]/70 text-[#5E232B] font-semibold',
        hoverItem: 'hover:bg-[#F6F3EE] text-[#181716]',
        checkColor: 'text-[#5E232B]',
      }
    case 'bolon':
      return {
        trigger: 'rounded-xl bg-[#FAF6EE] border-[#C49A45]/55 text-[#1C1917] focus:border-[#7A1E24]',
        menu: 'rounded-xl bg-[#FAF6EE] border-[#C49A45]/60 shadow-[0_18px_40px_-14px_rgba(28,25,23,0.24)]',
        activeItem: 'bg-[#7A1E24]/15 text-[#7A1E24] font-semibold',
        hoverItem: 'hover:bg-[#F2EAD9] text-[#1C1917]',
        checkColor: 'text-[#7A1E24]',
      }
    case 'agwk':
      return {
        trigger: 'rounded-2xl bg-[#F9F6EE] border-[#8D9B84]/40 text-[#382F27] focus:border-[#4B5641]',
        menu: 'rounded-2xl bg-[#F9F6EE] border-[#8D9B84]/45 shadow-[0_18px_40px_-14px_rgba(56,47,39,0.2)]',
        activeItem: 'bg-[#8D9B84]/22 text-[#382F27] font-semibold',
        hoverItem: 'hover:bg-[#F1EBE0] text-[#382F27]',
        checkColor: 'text-[#4B5641]',
      }
    case 'rupa-bali':
      return {
        trigger: 'rounded-2xl bg-[#FAF6EE] border-[#C49A45]/45 text-[#23201D] focus:border-[#B85A3A]',
        menu: 'rounded-2xl bg-[#FAF6EE] border-[#C49A45]/50 shadow-[0_18px_40px_-14px_rgba(35,32,29,0.22)]',
        activeItem: 'bg-[#C49A45]/18 text-[#23201D] font-semibold',
        hoverItem: 'hover:bg-[#EFE9DD] text-[#23201D]',
        checkColor: 'text-[#B85A3A]',
      }
    case 'keshiki':
      return {
        trigger: 'rounded-2xl bg-[#FBF8F1] border-[#8FA189]/40 text-[#2B2927] focus:border-[#53654C]',
        menu: 'rounded-2xl bg-[#FBF8F1] border-[#8FA189]/45 shadow-[0_18px_40px_-14px_rgba(43,41,39,0.2)]',
        activeItem: 'bg-[#E8B7BE]/28 text-[#2B2927] font-semibold',
        hoverItem: 'hover:bg-[#F4EFE4] text-[#2B2927]',
        checkColor: 'text-[#53654C]',
      }
    case 'letters-bloom':
      return {
        trigger: 'rounded-2xl bg-[#FAF6F0] border-[#C98C96]/45 text-[#272223] focus:border-[#5E232B]',
        menu: 'rounded-2xl bg-[#FAF6F0] border-[#C98C96]/50 shadow-[0_18px_40px_-14px_rgba(94,35,43,0.22)]',
        activeItem: 'bg-[#F3D5DE]/65 text-[#5E232B] font-semibold',
        hoverItem: 'hover:bg-[#F4ECE3] text-[#272223]',
        checkColor: 'text-[#5E232B]',
      }
    case 'seomra':
      return {
        trigger: 'rounded-none bg-[#F8F7F3] border-[#DED7CC] text-[#171717] focus:border-[#171717]',
        menu: 'rounded-none bg-[#F8F7F3] border-[#DED7CC] shadow-[0_18px_40px_-14px_rgba(23,23,23,0.22)]',
        activeItem: 'bg-[#F1EEE7] text-[#171717] font-semibold',
        hoverItem: 'hover:bg-[#F1EEE7] text-[#292929]',
        checkColor: 'text-[#171717]',
      }
    case 'whispering-dawn':
      return {
        trigger: 'rounded-2xl bg-[#FAF6EF] border-[#A7B19A]/45 text-[#59634F] focus:border-[#59634F]',
        menu: 'rounded-2xl bg-[#FAF6EF] border-[#A7B19A]/50 shadow-[0_18px_40px_-14px_rgba(89,99,79,0.2)]',
        activeItem: 'bg-[#EBC9B8]/45 text-[#59634F] font-semibold',
        hoverItem: 'hover:bg-[#E9D7B9]/35 text-[#59634F]',
        checkColor: 'text-[#59634F]',
      }
    case 'the-promise':
      return {
        trigger: 'rounded-2xl bg-[#FAF6EF] border-[#B89352]/40 text-[#2F2725] focus:border-[#D9A7AD]',
        menu: 'rounded-2xl bg-[#FAF6EF] border-[#B89352]/45 shadow-[0_18px_40px_-14px_rgba(47,39,37,0.2)]',
        activeItem: 'bg-[#EBD9BE]/45 text-[#2F2725] font-semibold',
        hoverItem: 'hover:bg-[#F3EAE0] text-[#2F2725]',
        checkColor: 'text-[#B89352]',
      }
    case 'our-beginning':
      return {
        trigger: 'rounded-none bg-[#F8F7F4] border-[#A99B8B]/45 text-[#252422] focus:border-[#252422]',
        menu: 'rounded-none bg-[#F8F7F4] border-[#A99B8B]/45 shadow-[0_18px_40px_-14px_rgba(37,36,34,0.22)]',
        activeItem: 'bg-[#EDEAE4] text-[#252422] font-semibold',
        hoverItem: 'hover:bg-[#EDEAE4] text-[#252422]',
        checkColor: 'text-[#252422]',
      }
    case 'family-gathering':
      return {
        trigger: 'rounded-2xl bg-[#FAF5EC] border-[#B65D3B]/40 text-[#3B2B23] focus:border-[#5D7052]',
        menu: 'rounded-2xl bg-[#FAF5EC] border-[#B65D3B]/45 shadow-[0_18px_40px_-14px_rgba(59,43,35,0.2)]',
        activeItem: 'bg-[#B65D3B]/15 text-[#3B2B23] font-semibold',
        hoverItem: 'hover:bg-[#F2E9DA] text-[#3B2B23]',
        checkColor: 'text-[#B65D3B]',
      }
    case 'happy-little-day':
      return {
        trigger: 'rounded-2xl bg-[#FFFBF2] border-[#F472B6]/40 text-[#3B2F4A] focus:border-[#F472B6]',
        menu: 'rounded-2xl bg-[#FFFBF2] border-[#F472B6]/45 shadow-[0_18px_40px_-14px_rgba(59,47,74,0.18)]',
        activeItem: 'bg-[#FBCFE8]/55 text-[#3B2F4A] font-semibold',
        hoverItem: 'hover:bg-[#FEF3C7]/60 text-[#3B2F4A]',
        checkColor: 'text-[#EC4899]',
      }
    case 'birthday-bash':
      return {
        trigger: 'rounded-2xl bg-[#131836] border-[#EC4899]/50 text-[#F8FAFC] focus:border-[#F97316]',
        menu: 'rounded-2xl bg-[#0B1026] border-[#EC4899]/55 shadow-[0_18px_40px_-14px_rgba(236,72,153,0.35)]',
        activeItem: 'bg-[#EC4899]/25 text-[#F8FAFC] font-semibold',
        hoverItem: 'hover:bg-[#7C3AED]/25 text-[#F8FAFC]',
        checkColor: 'text-[#F97316]',
      }
    case 'golden-moments':
      return {
        trigger: 'rounded-xl bg-[#FAF6EF] border-[#C29B54]/45 text-[#191614] focus:border-[#C29B54]',
        menu: 'rounded-xl bg-[#FAF6EF] border-[#C29B54]/50 shadow-[0_18px_40px_-14px_rgba(25,22,20,0.22)]',
        activeItem: 'bg-[#EBD9BE]/55 text-[#191614] font-semibold',
        hoverItem: 'hover:bg-[#E6DDD0]/60 text-[#191614]',
        checkColor: 'text-[#C29B54]',
      }
    case 'little-muslim':
      return {
        trigger: 'rounded-2xl bg-[#FFFBF2] border-[#6B9080]/40 text-[#233D32] focus:border-[#6B9080]',
        menu: 'rounded-2xl bg-[#FFFBF2] border-[#6B9080]/45 shadow-[0_18px_40px_-14px_rgba(35,61,50,0.18)]',
        activeItem: 'bg-[#D1FAE5]/70 text-[#233D32] font-semibold',
        hoverItem: 'hover:bg-[#E0F2FE]/60 text-[#233D32]',
        checkColor: 'text-[#6B9080]',
      }
    case 'barakah-moment':
      return {
        trigger: 'rounded-xl bg-[#FAF6EF] border-[#1B4332]/30 text-[#1B4332] focus:border-[#C49A45]',
        menu: 'rounded-xl bg-[#FAF6EF] border-[#1B4332]/35 shadow-[0_18px_40px_-14px_rgba(27,67,50,0.2)]',
        activeItem: 'bg-[#1B4332]/12 text-[#1B4332] font-semibold',
        hoverItem: 'hover:bg-[#EAE2D6]/60 text-[#1B4332]',
        checkColor: 'text-[#C49A45]',
      }
    case 'festive-family':
      return {
        trigger: 'rounded-2xl bg-[#FAF5EB] border-[#B65D3B]/40 text-[#3B2B23] focus:border-[#5D6B4A]',
        menu: 'rounded-2xl bg-[#FAF5EB] border-[#B65D3B]/45 shadow-[0_18px_40px_-14px_rgba(59,43,35,0.2)]',
        activeItem: 'bg-[#B65D3B]/15 text-[#3B2B23] font-semibold',
        hoverItem: 'hover:bg-[#F2E7D5] text-[#3B2B23]',
        checkColor: 'text-[#B65D3B]',
      }
    case 'little-blessing':
      return {
        trigger: 'rounded-2xl bg-[#FFFDF7] border-[#A78BFA]/40 text-[#3F3351] focus:border-[#F472B6]',
        menu: 'rounded-2xl bg-[#FFFDF7] border-[#A78BFA]/45 shadow-[0_18px_40px_-14px_rgba(63,51,81,0.16)]',
        activeItem: 'bg-[#EDE9FE]/80 text-[#3F3351] font-semibold',
        hoverItem: 'hover:bg-[#FCE7F3]/55 text-[#3F3351]',
        checkColor: 'text-[#8B5CF6]',
      }
    case 'barakah-of-life':
      return {
        trigger: 'rounded-xl bg-[#FAF6EF] border-[#7D8F69]/40 text-[#334029] focus:border-[#C49A45]',
        menu: 'rounded-xl bg-[#FAF6EF] border-[#7D8F69]/45 shadow-[0_18px_40px_-14px_rgba(51,64,41,0.18)]',
        activeItem: 'bg-[#7D8F69]/18 text-[#334029] font-semibold',
        hoverItem: 'hover:bg-[#F0EAD8] text-[#334029]',
        checkColor: 'text-[#C49A45]',
      }
    case 'warm-family-moments':
      return {
        trigger: 'rounded-2xl bg-[#FAF5EC] border-[#B65D3B]/40 text-[#433027] focus:border-[#6B7A58]',
        menu: 'rounded-2xl bg-[#FAF5EC] border-[#B65D3B]/45 shadow-[0_18px_40px_-14px_rgba(67,48,39,0.18)]',
        activeItem: 'bg-[#B65D3B]/15 text-[#433027] font-semibold',
        hoverItem: 'hover:bg-[#F3E7D7] text-[#433027]',
        checkColor: 'text-[#B65D3B]',
      }
    case 'garden-jam':
    default:
      return {
        trigger: 'rounded-2xl bg-[#FBF9F2] border-[#8DAE78]/35 text-[#213526] focus:border-[#789268]',
        menu: 'rounded-2xl bg-[#FBF9F2] border-[#8DAE78]/40 shadow-[0_18px_40px_-14px_rgba(33,53,38,0.2)]',
        activeItem: 'bg-[#8DAE78]/20 text-[#213526] font-semibold',
        hoverItem: 'hover:bg-[#F2F5EC] text-[#213526]',
        checkColor: 'text-[#789268]',
      }
  }
})

const selectOption = (value: string) => {
  emit('update:modelValue', value)
  isOpen.value = false
}

const handleClickOutside = (e: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="rootRef" class="relative w-full">
    <button
      type="button"
      :aria-expanded="isOpen"
      class="w-full px-4 py-3 border text-sm flex items-center justify-between gap-2 transition-colors focus:outline-none cursor-pointer"
      :class="themeClasses.trigger"
      @click="isOpen = !isOpen"
    >
      <span class="truncate">{{ selectedLabel }}</span>
      <ChevronDown
        class="w-4 h-4 shrink-0 transition-transform duration-200 opacity-75"
        :class="isOpen ? 'rotate-180' : ''"
      />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-1.5 scale-[0.98]"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-120 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1.5 scale-[0.98]"
    >
      <ul
        v-if="isOpen"
        role="listbox"
        class="absolute left-0 right-0 mt-1.5 z-30 border p-1.5 space-y-0.5 overflow-hidden"
        :class="themeClasses.menu"
      >
        <li v-for="opt in options" :key="opt.value">
          <button
            type="button"
            role="option"
            :aria-selected="opt.value === modelValue"
            class="w-full px-3.5 py-2.5 rounded-xl text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer"
            :class="opt.value === modelValue ? themeClasses.activeItem : themeClasses.hoverItem"
            @click="selectOption(opt.value)"
          >
            <span>{{ opt.label }}</span>
            <Check
              v-if="opt.value === modelValue"
              class="w-4 h-4 shrink-0"
              :class="themeClasses.checkColor"
            />
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>
