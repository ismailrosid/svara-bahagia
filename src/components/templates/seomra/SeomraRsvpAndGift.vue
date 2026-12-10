<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, Send, MapPin } from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { GiftAccount, GiftShippingAddress, RsvpWishItem } from '@/types/invitation'

const props = defineProps<{
  wishes: RsvpWishItem[]
  bankAccounts: GiftAccount[]
  giftShipping?: GiftShippingAddress
  isSubmitting: boolean
}>()

const emit = defineEmits<{
  submitRsvp: [payload: { guest_name: string; attendance: 'hadir' | 'ragu' | 'tidak_hadir'; guest_count: number; message: string }]
}>()

const guestName = ref('')
const attendance = ref<'hadir' | 'ragu' | 'tidak_hadir'>('hadir')
const guestCount = ref(1)
const message = ref('')
const feedbackMsg = ref('')
const copiedId = ref<string | null>(null)

const attendanceOptions = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan Hadir' },
]

function handleSubmit() {
  if (!guestName.value.trim() || !message.value.trim()) {
    feedbackMsg.value = 'Mohon lengkapi nama dan ucapan Anda.'
    return
  }
  emit('submitRsvp', {
    guest_name: guestName.value.trim(),
    attendance: attendance.value,
    guest_count: attendance.value === 'tidak_hadir' ? 0 : Math.max(1, guestCount.value),
    message: message.value.trim(),
  })
  guestName.value = ''
  message.value = ''
  feedbackMsg.value = 'Terima kasih! Konfirmasi kehadiran dan doa Anda telah tersimpan.'
}

async function copyAccount(id: string, num: string) {
  try {
    await navigator.clipboard.writeText(num.replace(/\s+/g, ''))
    copiedId.value = id
    setTimeout(() => {
      if (copiedId.value === id) copiedId.value = null
    }, 2200)
  } catch {
    copiedId.value = null
  }
}

function formatBadge(status: RsvpWishItem['attendance']) {
  if (status === 'hadir') return 'Hadir'
  if (status === 'ragu') return 'Masih Ragu'
  return 'Berhalangan'
}
</script>

<template>
  <section id="seomra-rsvp" class="py-20 sm:py-28 px-4 sm:px-8 bg-[#F1EEE7] text-[#171717]">
    <div class="max-w-6xl mx-auto space-y-16">
      <!-- RSVP & Wishes -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          class="lg:col-span-6 seomra-reveal border border-[#DED7CC] bg-[#F8F7F3] p-6 sm:p-9 space-y-6"
        >
          <div class="space-y-1.5 border-b border-[#DED7CC] pb-4">
            <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#75685D]">
              07 • Konfirmasi Kehadiran
            </p>
            <h2 class="font-serif text-3xl font-semibold text-[#171717]">
              RSVP &amp; Ucapan
            </h2>
          </div>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#75685D] mb-1.5">
                Nama Tamu
              </label>
              <input
                v-model="guestName"
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                class="w-full bg-white border border-[#DED7CC] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#75685D] mb-1.5">
                  Kehadiran
                </label>
                <CustomSelect
                  v-model="attendance"
                  :options="attendanceOptions"
                  variant="seomra"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#75685D] mb-1.5">
                  Jumlah Tamu
                </label>
                <input
                  v-model.number="guestCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="attendance === 'tidak_hadir'"
                  class="w-full bg-white border border-[#DED7CC] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#171717] disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#75685D] mb-1.5">
                Ucapan &amp; Doa
              </label>
              <textarea
                v-model="message"
                rows="3"
                placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                class="w-full bg-white border border-[#DED7CC] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
              />
            </div>

            <p v-if="feedbackMsg" class="text-xs font-medium text-[#292929]">
              {{ feedbackMsg }}
            </p>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#171717] text-[#F8F7F3] text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#292929] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send class="w-4 h-4" />
              <span>{{ isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi' }}</span>
            </button>
          </form>
        </div>

        <!-- Wishes List -->
        <div class="lg:col-span-6 seomra-reveal space-y-4">
          <h3 class="font-serif text-2xl font-semibold text-[#171717]">
            Ucapan &amp; Doa ({{ props.wishes.length }})
          </h3>
          <div class="space-y-3 max-h-[430px] overflow-y-auto pr-1">
            <article
              v-for="wish in props.wishes"
              :key="wish.id"
              class="border border-[#DED7CC] bg-[#F8F7F3] p-5 space-y-2"
            >
              <div class="flex items-center justify-between gap-2">
                <p class="font-semibold text-sm text-[#171717]">
                  {{ wish.guest_name }}
                </p>
                <span
                  class="px-2.5 py-0.5 border border-[#DED7CC] text-[10px] font-semibold uppercase tracking-wider text-[#75685D]"
                >
                  {{ formatBadge(wish.attendance) }}
                </span>
              </div>
              <p class="text-xs sm:text-sm leading-relaxed text-[#75685D]">
                {{ wish.message }}
              </p>
            </article>
          </div>
        </div>
      </div>

      <!-- Clean Wedding Gift -->
      <div class="seomra-reveal border border-[#DED7CC] bg-[#F8F7F3] p-6 sm:p-10 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DED7CC] pb-5">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#75685D]">
              08 • Wedding Gift
            </p>
            <h2 class="font-serif text-3xl font-semibold text-[#171717] mt-1">
              Tanda Kasih
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-[#75685D] max-w-md">
            Doa restu Anda merupakan karunia terindah. Bagi yang ingin mengirimkan tanda kasih secara digital:
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div
            v-for="acc in bankAccounts"
            :key="acc.id"
            class="border border-[#DED7CC] bg-[#F1EEE7]/70 p-5 space-y-3"
          >
            <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#75685D]">
              {{ acc.bank_name }}
            </p>
            <p class="font-serif text-2xl font-semibold text-[#171717] tracking-wide">
              {{ acc.account_number }}
            </p>
            <p class="text-xs text-[#75685D]">a.n. {{ acc.account_holder }}</p>
            <button
              type="button"
              class="inline-flex items-center gap-2 px-4 py-2 bg-[#171717] text-[#F8F7F3] text-xs font-semibold uppercase tracking-wider hover:bg-[#292929] transition-colors cursor-pointer"
              @click="copyAccount(acc.id, acc.account_number)"
            >
              <Check v-if="copiedId === acc.id" class="w-3.5 h-3.5 text-[#DED7CC]" />
              <Copy v-else class="w-3.5 h-3.5" />
              <span>{{ copiedId === acc.id ? 'Tersalin' : 'Salin Nomor' }}</span>
            </button>
          </div>
        </div>

        <div
          v-if="giftShipping"
          class="border-t border-[#DED7CC] pt-5 text-xs sm:text-sm text-[#75685D] flex items-start gap-2.5"
        >
          <MapPin class="w-4 h-4 text-[#171717] shrink-0 mt-0.5" />
          <div>
            <p class="font-semibold text-[#171717]">
              Alamat Pengiriman Hadiah ({{ giftShipping.recipient_name }})
            </p>
            <p>{{ giftShipping.address }} • {{ giftShipping.phone }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
