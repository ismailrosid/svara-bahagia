<script setup lang="ts">
import { ref } from 'vue'
import type { GiftAccount, GiftShippingAddress } from '@/types/invitation'
import MulyoSectionHeading from './MulyoSectionHeading.vue'
import { Copy, Check, Gift, MapPin } from 'lucide-vue-next'

defineProps<{
  accounts: GiftAccount[]
  shippingAddress?: GiftShippingAddress
}>()

const copiedId = ref<string | null>(null)

const copyAccount = async (id: string, number: string) => {
  try {
    await navigator.clipboard.writeText(number.replace(/\s+/g, ''))
    copiedId.value = id
    setTimeout(() => {
      copiedId.value = null
    }, 2200)
  } catch {
    // ignore clipboard fallback
  }
}
</script>

<template>
  <section id="mulyo-gift" class="py-20 sm:py-26 px-5 bg-[#FAF6EF]">
    <div class="max-w-4xl mx-auto space-y-12">
      <div class="mulyo-reveal">
        <MulyoSectionHeading
          eyebrow="Tanda Kasih"
          title="Wedding Gift"
          subtitle="Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun apabila ingin memberikan tanda kasih, dapat melalui rekening berikut:"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="acc in accounts"
          :key="acc.id"
          class="mulyo-reveal rounded-[24px] bg-[#F5EFE6] border border-[#7C9070]/25 p-6 sm:p-7 space-y-4 shadow-xs"
        >
          <div class="flex items-center justify-between">
            <span class="font-serif text-xl font-bold text-[#3D3028]">
              {{ acc.bank_name }}
            </span>
            <Gift class="w-5 h-5 text-[#D8A7B1]" />
          </div>

          <div>
            <p class="text-xs text-[#7A6A5C]">Nomor Rekening</p>
            <p class="font-mono text-lg sm:text-xl font-bold text-[#3D3028] mt-0.5">
              {{ acc.account_number }}
            </p>
            <p class="text-xs text-[#5F6F52] font-medium mt-1">
              a.n. {{ acc.account_holder }}
            </p>
          </div>

          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#7C9070]/35 text-xs font-semibold text-[#3D3028] hover:bg-[#5F6F52] hover:text-[#FAF6EF] transition-colors cursor-pointer"
            @click="copyAccount(acc.id, acc.account_number)"
          >
            <Check v-if="copiedId === acc.id" class="w-3.5 h-3.5" />
            <Copy v-else class="w-3.5 h-3.5" />
            {{ copiedId === acc.id ? 'Nomor Tersalin' : 'Salin Nomor Rekening' }}
          </button>
        </article>
      </div>

      <!-- Optional Physical Gift Address -->
      <div
        v-if="shippingAddress"
        class="mulyo-reveal rounded-[24px] bg-[#F5EFE6]/80 border border-[#7C9070]/20 p-6 text-center space-y-2"
      >
        <div class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#5F6F52]">
          <MapPin class="w-3.5 h-3.5" />
          Alamat Pengiriman Hadiah
        </div>
        <p class="font-serif text-lg font-bold text-[#3D3028]">
          {{ shippingAddress.recipient_name }}
        </p>
        <p class="text-xs sm:text-sm text-[#7A6A5C] max-w-md mx-auto">
          {{ shippingAddress.address }} ({{ shippingAddress.phone }})
        </p>
      </div>
    </div>
  </section>
</template>
