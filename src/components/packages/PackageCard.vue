<script setup lang="ts">
import { computed } from 'vue'
import type { InvitationPackage } from '@/types/commerce'
import { formatRupiah, getEffectivePrice } from '@/utils/formatters'
import { Check, Sparkles, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{
  pkg: InvitationPackage
  selected?: boolean
}>()

const emit = defineEmits<{
  select: [pkg: InvitationPackage]
}>()

const effectivePrice = computed(() =>
  getEffectivePrice(props.pkg.price, props.pkg.discounted_price)
)

const hasDiscount = computed(
  () =>
    props.pkg.discounted_price !== null &&
    props.pkg.discounted_price < props.pkg.price
)
</script>

<template>
  <article
    :class="[
      'group relative rounded-[28px] p-7 sm:p-8 transition-all duration-350 flex flex-col justify-between border',
      selected
        ? 'bg-white border-[#F48FB1] ring-2 ring-[#F48FB1]/45 shadow-studio-hover -translate-y-1.5'
        : pkg.is_popular
          ? 'bg-white border-[#F48FB1]/55 shadow-studio hover:shadow-studio-hover hover:-translate-y-1.5'
          : 'bg-white/90 border-[#392B38]/10 shadow-xs hover:shadow-studio hover:-translate-y-1.5',
    ]"
  >
    <!-- Top Accent Ribbon -->
    <div
      class="absolute top-0 inset-x-8 h-1.5 rounded-b-full"
      :style="{ backgroundColor: pkg.accent_color || '#F48FB1' }"
    />

    <div>
      <!-- Category & Popular / Discount Badges -->
      <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
        <span
          class="px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#FFF8F0] text-[#392B38] border border-[#392B38]/10"
        >
          {{ pkg.category }}
        </span>

        <div class="flex items-center gap-2">
          <span
            v-if="hasDiscount && pkg.discount_percentage"
            class="px-3 py-1 rounded-full text-[11px] font-bold bg-[#FFE082]/75 text-[#392B38]"
          >
            Hemat {{ pkg.discount_percentage }}%
          </span>
          <span
            v-if="pkg.is_popular"
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F48FB1] text-[#392B38]"
          >
            <Sparkles class="w-3 h-3" />
            Paling Diminati
          </span>
        </div>
      </div>

      <!-- Title & Description -->
      <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38]">
        {{ pkg.name }}
      </h3>
      <p class="mt-2 text-sm text-[#806B77] leading-relaxed min-h-[44px]">
        {{ pkg.description }}
      </p>

      <!-- Pricing Block -->
      <div class="mt-6 pb-6 border-b border-[#392B38]/10">
        <div v-if="hasDiscount" class="flex items-center gap-2 mb-1">
          <span class="text-sm text-[#806B77] line-through">
            {{ formatRupiah(pkg.price) }}
          </span>
        </div>
        <div class="flex items-baseline gap-1.5">
          <span class="font-serif text-3xl sm:text-4xl font-bold text-[#392B38]">
            {{ formatRupiah(effectivePrice) }}
          </span>
          <span class="text-xs text-[#806B77] font-medium">/ acara</span>
        </div>
      </div>

      <!-- Dynamic Features List -->
      <ul class="mt-6 space-y-3 mb-8">
        <li
          v-for="feat in pkg.features"
          :key="feat.key"
          class="flex items-start gap-2.5 text-sm text-[#392B38]"
        >
          <span
            class="w-5 h-5 mt-0.5 rounded-full flex items-center justify-center shrink-0"
            :style="{ backgroundColor: `${pkg.accent_color || '#F48FB1'}45` }"
          >
            <Check class="w-3 h-3 text-[#392B38]" />
          </span>
          <span :class="feat.is_highlighted ? 'font-semibold' : 'font-normal'">
            {{ feat.label }}
          </span>
        </li>
      </ul>
    </div>

    <!-- CTA Button -->
    <button
      type="button"
      :class="[
        'w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer',
        selected || pkg.is_popular
          ? 'bg-[#392B38] text-[#FFF8F0] hover:bg-[#F48FB1] hover:text-[#392B38] shadow-studio'
          : 'bg-[#FFF8F0] text-[#392B38] border border-[#392B38]/15 hover:bg-[#392B38] hover:text-[#FFF8F0]',
      ]"
      @click="emit('select', pkg)"
    >
      <span>{{ selected ? 'Paket Dipilih — Lanjut Checkout' : 'Pilih Paket' }}</span>
      <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </button>
  </article>
</template>
