<script setup lang="ts">
import { computed } from 'vue'
import type { InvitationPackage, PackageFeature } from '@/types/commerce'
import { formatRupiah, getEffectivePrice } from '@/utils/formatters'
import { Check, Minus, Sparkles } from 'lucide-vue-next'

const props = defineProps<{
  packages: InvitationPackage[]
}>()

const emit = defineEmits<{
  select: [pkg: InvitationPackage]
}>()

// Dynamically collect all unique features across all packages from the backend
const allFeatures = computed(() => {
  const map = new Map<string, PackageFeature>()
  for (const pkg of props.packages) {
    for (const feat of pkg.features) {
      if (!map.has(feat.key)) {
        map.set(feat.key, feat)
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.sort_order - b.sort_order)
})

const hasFeature = (pkg: InvitationPackage, featureKey: string) =>
  pkg.features.some((f) => f.key === featureKey)

// Highlight rows that differ between packages
const isDifferentAcrossPackages = (featureKey: string) => {
  if (props.packages.length <= 1) return false
  const first = hasFeature(props.packages[0], featureKey)
  return props.packages.some((pkg) => hasFeature(pkg, featureKey) !== first)
}
</script>

<template>
  <div
    v-if="packages.length > 0"
    class="rounded-[28px] bg-white border border-[#392B38]/10 shadow-studio overflow-hidden"
  >
    <div class="p-6 sm:p-8 border-b border-[#392B38]/10 bg-[#FFF8F0]/70">
      <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#806B77] mb-1">
        <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
        Perbandingan Fitur
      </div>
      <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38]">
        Bandingkan Benefit Setiap Paket
      </h3>
      <p class="text-sm text-[#806B77] mt-1">
        Lihat perbedaan fitur secara jelas agar kamu bisa memilih paket yang paling pas untuk acaramu.
      </p>
    </div>

    <!-- Desktop Comparison Table -->
    <div class="hidden md:block overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-[#392B38]/10 bg-white">
            <th class="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-[#806B77] w-[34%]">
              Fitur Undangan
            </th>
            <th
              v-for="pkg in packages"
              :key="pkg.id"
              class="py-5 px-5 text-center"
              :class="pkg.is_popular ? 'bg-[#FFF0F5]/60' : ''"
            >
              <span class="block font-serif text-lg font-bold text-[#392B38]">
                {{ pkg.name }}
              </span>
              <span class="block text-xs font-semibold text-[#F48FB1] mt-0.5">
                {{ formatRupiah(getEffectivePrice(pkg.price, pkg.discounted_price)) }}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="feat in allFeatures"
            :key="feat.key"
            :class="[
              'border-b border-[#392B38]/8 transition-colors',
              isDifferentAcrossPackages(feat.key) ? 'bg-[#FFF8F0]/55' : 'bg-white',
            ]"
          >
            <td class="py-3.5 px-6 text-sm text-[#392B38] font-medium">
              {{ feat.label }}
              <span
                v-if="isDifferentAcrossPackages(feat.key)"
                class="ml-2 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFE082]/60 text-[#392B38]"
              >
                Pembeda
              </span>
            </td>
            <td
              v-for="pkg in packages"
              :key="`${pkg.id}-${feat.key}`"
              class="py-3.5 px-5 text-center"
              :class="pkg.is_popular ? 'bg-[#FFF0F5]/35' : ''"
            >
              <span
                v-if="hasFeature(pkg, feat.key)"
                class="inline-flex w-6 h-6 rounded-full bg-[#B8E0D2]/60 items-center justify-center"
              >
                <Check class="w-3.5 h-3.5 text-[#392B38]" />
              </span>
              <span
                v-else
                class="inline-flex w-6 h-6 rounded-full bg-[#392B38]/5 items-center justify-center"
              >
                <Minus class="w-3.5 h-3.5 text-[#806B77]/60" />
              </span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="bg-white">
            <td class="py-5 px-6" />
            <td
              v-for="pkg in packages"
              :key="`cta-${pkg.id}`"
              class="py-5 px-5 text-center"
              :class="pkg.is_popular ? 'bg-[#FFF0F5]/35' : ''"
            >
              <button
                type="button"
                class="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#392B38] text-[#FFF8F0] hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors cursor-pointer"
                @click="emit('select', pkg)"
              >
                Pilih {{ pkg.name }}
              </button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Mobile Comparison Accordion / Cards -->
    <div class="md:hidden p-5 space-y-5">
      <div
        v-for="pkg in packages"
        :key="`mob-${pkg.id}`"
        class="rounded-2xl border border-[#392B38]/10 p-5 bg-[#FFF8F0]/50 space-y-3"
      >
        <div class="flex items-center justify-between">
          <h4 class="font-serif text-xl font-bold text-[#392B38]">{{ pkg.name }}</h4>
          <span class="text-sm font-bold text-[#392B38]">
            {{ formatRupiah(getEffectivePrice(pkg.price, pkg.discounted_price)) }}
          </span>
        </div>
        <ul class="space-y-2">
          <li
            v-for="feat in allFeatures"
            :key="`mob-${pkg.id}-${feat.key}`"
            class="flex items-center gap-2 text-xs"
            :class="hasFeature(pkg, feat.key) ? 'text-[#392B38]' : 'text-[#806B77]/60 line-through'"
          >
            <Check v-if="hasFeature(pkg, feat.key)" class="w-3.5 h-3.5 text-[#F48FB1] shrink-0" />
            <Minus v-else class="w-3.5 h-3.5 text-[#806B77]/40 shrink-0" />
            <span>{{ feat.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
