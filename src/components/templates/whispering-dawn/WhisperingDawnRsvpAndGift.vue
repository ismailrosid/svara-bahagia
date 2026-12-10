<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, Gift, Send, MapPin } from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { GiftAccount, GiftShippingAddress, RsvpWishItem } from '@/types/invitation'
import { WHISPERING_DAWN_ASSETS } from '@/design-system/templates/whispering-dawn/whisperingDawn.assets'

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
  feedbackMsg.value = 'Terima kasih! Konfirmasi kehadiran dan doa Anda telah tercatat.'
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
  <section id="dawn-rsvp" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#E9D7B9]/30 text-[#59634F]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          class="lg:col-span-6 dawn-reveal rounded-[28px] bg-[#FAF6EF] border border-[#A7B19A]/35 p-6 sm:p-8 shadow-[0_18px_45px_-22px_rgba(89,99,79,0.14)] space-y-6"
        >
          <div class="space-y-2">
            <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#A39383]">
              Konfirmasi Kehadiran
            </p>
            <h2 class="font-serif text-3xl font-bold text-[#59634F]">
              RSVP &amp; Doa Restu
            </h2>
          </div>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#A39383] mb-1.5">
                Nama Tamu
              </label>
              <input
                v-model="guestName"
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                class="w-full rounded-2xl bg-white border border-[#A7B19A]/40 px-4 py-3 text-sm text-[#59634F] focus:outline-none focus:border-[#59634F]"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#A39383] mb-1.5">
                  Kehadiran
                </label>
                <CustomSelect
                  v-model="attendance"
                  :options="attendanceOptions"
                  variant="whispering-dawn"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#A39383] mb-1.5">
                  Jumlah Tamu
                </label>
                <input
                  v-model.number="guestCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="attendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#A7B19A]/40 px-4 py-3 text-sm text-[#59634F] focus:outline-none focus:border-[#59634F] disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#A39383] mb-1.5">
                Ucapan &amp; Doa
              </label>
              <textarea
                v-model="message"
                rows="3"
                placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                class="w-full rounded-2xl bg-white border border-[#A7B19A]/40 px-4 py-3 text-sm text-[#59634F] focus:outline-none focus:border-[#59634F]"
              />
            </div>

            <p v-if="feedbackMsg" class="text-xs font-medium text-[#59634F]">
              {{ feedbackMsg }}
            </p>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#59634F] text-[#FAF6EF] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#A39383] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send class="w-4 h-4" />
              <span>{{ isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}</span>
            </button>
          </form>
        </div>

        <div class="lg:col-span-6 dawn-reveal space-y-4">
          <h3 class="font-serif text-2xl font-bold text-[#59634F]">
            Doa &amp; Ucapan Hangat ({{ props.wishes.length }})
          </h3>
          <div class="space-y-3 max-h-[430px] overflow-y-auto pr-1">
            <article
              v-for="wish in props.wishes"
              :key="wish.id"
              class="rounded-2xl bg-[#FAF6EF] border border-[#A7B19A]/30 p-5 space-y-2 shadow-xs"
            >
              <div class="flex items-center justify-between gap-2">
                <p class="font-semibold text-sm text-[#59634F]">
                  {{ wish.guest_name }}
                </p>
                <span
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#EBC9B8]/45 text-[#59634F]"
                >
                  {{ formatBadge(wish.attendance) }}
                </span>
              </div>
              <p class="text-xs sm:text-sm leading-relaxed text-[#A39383]">
                {{ wish.message }}
              </p>
            </article>
          </div>
        </div>
      </div>

      <!-- Wedding Gift -->
      <div
        class="dawn-reveal rounded-[28px] bg-[#FAF6EF] border border-[#A7B19A]/35 p-6 sm:p-10 text-center space-y-8 shadow-[0_18px_45px_-22px_rgba(89,99,79,0.14)]"
      >
        <div class="space-y-2.5">
          <div
            class="w-11 h-11 rounded-full bg-[#EBC9B8]/45 text-[#59634F] mx-auto flex items-center justify-center"
          >
            <Gift class="w-5 h-5" />
          </div>
          <h2 class="font-serif text-3xl font-bold text-[#59634F]">
            Tanda Kasih &amp; Hadiah Pernikahan
          </h2>
          <div
            class="flex justify-center text-[#D9AFA8]"
            v-html="WHISPERING_DAWN_ASSETS.dawnDivider"
          />
          <p class="text-xs sm:text-sm text-[#A39383] max-w-xl mx-auto">
            Kehadiran dan doa restu Anda adalah karunia terindah bagi kami. Jika ingin mengirimkan tanda kasih secara digital, dapat melalui rekening berikut:
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div
            v-for="acc in bankAccounts"
            :key="acc.id"
            class="rounded-2xl bg-[#E9D7B9]/30 border border-[#A7B19A]/35 p-5 text-left space-y-3"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#A39383]">
              {{ acc.bank_name }}
            </p>
            <p class="font-serif text-xl font-bold text-[#59634F] tracking-wide">
              {{ acc.account_number }}
            </p>
            <p class="text-xs text-[#A39383]">a.n. {{ acc.account_holder }}</p>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#59634F] text-[#FAF6EF] text-xs font-semibold hover:bg-[#A39383] transition-colors cursor-pointer"
              @click="copyAccount(acc.id, acc.account_number)"
            >
              <Check v-if="copiedId === acc.id" class="w-3.5 h-3.5 text-[#E9D7B9]" />
              <Copy v-else class="w-3.5 h-3.5" />
              <span>{{ copiedId === acc.id ? 'Nomor Tersalin' : 'Salin Nomor Rekening' }}</span>
            </button>
          </div>
        </div>

        <div
          v-if="giftShipping"
          class="max-w-xl mx-auto rounded-2xl bg-[#E9D7B9]/25 border border-[#A7B19A]/25 px-5 py-4 text-xs sm:text-sm text-[#A39383] flex items-start justify-center gap-2.5 text-left"
        >
          <MapPin class="w-4 h-4 text-[#D9AFA8] shrink-0 mt-0.5" />
          <div>
            <p class="font-semibold text-[#59634F]">
              Alamat Pengiriman Hadiah ({{ giftShipping.recipient_name }})
            </p>
            <p>{{ giftShipping.address }} • {{ giftShipping.phone }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
