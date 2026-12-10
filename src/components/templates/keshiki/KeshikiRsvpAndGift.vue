<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, Gift, Send, MapPin } from 'lucide-vue-next'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import type { GiftAccount, GiftShippingAddress, RsvpWishItem } from '@/types/invitation'
import { KESHIKI_ASSETS } from '@/design-system/templates/keshiki/keshiki.assets'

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
  <section id="keshiki-rsvp" class="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4EFE4]/75 text-[#2B2927]">
    <div class="max-w-5xl mx-auto space-y-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          class="lg:col-span-6 keshiki-reveal rounded-[28px] bg-[#FBF8F1] border border-[#8FA189]/35 p-6 sm:p-8 shadow-[0_18px_45px_-22px_rgba(43,41,39,0.14)] space-y-6"
        >
          <div class="space-y-2">
            <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#53654C]">
              Konfirmasi Kehadiran
            </p>
            <h2 class="font-serif text-3xl font-bold text-[#2B2927]">
              RSVP &amp; Ucapan Doa
            </h2>
          </div>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#736D65] mb-1.5">
                Nama Tamu
              </label>
              <input
                v-model="guestName"
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                class="w-full rounded-2xl bg-white border border-[#8FA189]/40 px-4 py-3 text-sm text-[#2B2927] focus:outline-none focus:border-[#53654C]"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#736D65] mb-1.5">
                  Kehadiran
                </label>
                <CustomSelect
                  v-model="attendance"
                  :options="attendanceOptions"
                  variant="keshiki"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#736D65] mb-1.5">
                  Jumlah Tamu
                </label>
                <input
                  v-model.number="guestCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="attendance === 'tidak_hadir'"
                  class="w-full rounded-2xl bg-white border border-[#8FA189]/40 px-4 py-3 text-sm text-[#2B2927] focus:outline-none focus:border-[#53654C] disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#736D65] mb-1.5">
                Ucapan &amp; Doa
              </label>
              <textarea
                v-model="message"
                rows="3"
                placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                class="w-full rounded-2xl bg-white border border-[#8FA189]/40 px-4 py-3 text-sm text-[#2B2927] focus:outline-none focus:border-[#53654C]"
              />
            </div>

            <p v-if="feedbackMsg" class="text-xs font-medium text-[#53654C]">
              {{ feedbackMsg }}
            </p>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#2B2927] text-[#FBF8F1] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#53654C] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send class="w-4 h-4" />
              <span>{{ isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}</span>
            </button>
          </form>
        </div>

        <div class="lg:col-span-6 keshiki-reveal space-y-4">
          <h3 class="font-serif text-2xl font-bold text-[#2B2927]">
            Doa &amp; Ucapan Hangat ({{ props.wishes.length }})
          </h3>
          <div class="space-y-3 max-h-[430px] overflow-y-auto pr-1">
            <article
              v-for="wish in props.wishes"
              :key="wish.id"
              class="rounded-2xl bg-[#FBF8F1] border border-[#8FA189]/30 p-5 space-y-2 shadow-xs"
            >
              <div class="flex items-center justify-between gap-2">
                <p class="font-semibold text-sm text-[#2B2927]">
                  {{ wish.guest_name }}
                </p>
                <span
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#F4EFE4] text-[#53654C]"
                >
                  {{ formatBadge(wish.attendance) }}
                </span>
              </div>
              <p class="text-xs sm:text-sm leading-relaxed text-[#736D65]">
                {{ wish.message }}
              </p>
            </article>
          </div>
        </div>
      </div>

      <!-- Wedding Gift -->
      <div
        class="keshiki-reveal rounded-[28px] bg-[#FBF8F1] border border-[#8FA189]/35 p-6 sm:p-10 text-center space-y-8 shadow-[0_18px_45px_-22px_rgba(43,41,39,0.14)]"
      >
        <div class="space-y-2.5">
          <div
            class="w-11 h-11 rounded-full bg-[#F4EFE4] text-[#B77363] mx-auto flex items-center justify-center"
          >
            <Gift class="w-5 h-5" />
          </div>
          <h2 class="font-serif text-3xl font-bold text-[#2B2927]">
            Tanda Kasih &amp; Hadiah Pernikahan
          </h2>
          <div
            class="flex justify-center text-[#C98C96]"
            v-html="KESHIKI_ASSETS.botanicalDivider"
          />
          <p class="text-xs sm:text-sm text-[#736D65] max-w-xl mx-auto">
            Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami. Jika ingin mengirimkan tanda kasih secara digital, dapat melalui rekening berikut:
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div
            v-for="acc in bankAccounts"
            :key="acc.id"
            class="rounded-2xl bg-[#F4EFE4]/80 border border-[#8FA189]/35 p-5 text-left space-y-3"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#53654C]">
              {{ acc.bank_name }}
            </p>
            <p class="font-serif text-xl font-bold text-[#2B2927] tracking-wide">
              {{ acc.account_number }}
            </p>
            <p class="text-xs text-[#736D65]">a.n. {{ acc.account_holder }}</p>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B2927] text-[#FBF8F1] text-xs font-semibold hover:bg-[#53654C] transition-colors cursor-pointer"
              @click="copyAccount(acc.id, acc.account_number)"
            >
              <Check v-if="copiedId === acc.id" class="w-3.5 h-3.5 text-[#E8B7BE]" />
              <Copy v-else class="w-3.5 h-3.5" />
              <span>{{ copiedId === acc.id ? 'Nomor Tersalin' : 'Salin Nomor Rekening' }}</span>
            </button>
          </div>
        </div>

        <div
          v-if="giftShipping"
          class="max-w-xl mx-auto rounded-2xl bg-[#F4EFE4]/55 border border-[#8FA189]/25 px-5 py-4 text-xs sm:text-sm text-[#736D65] flex items-start justify-center gap-2.5 text-left"
        >
          <MapPin class="w-4 h-4 text-[#B77363] shrink-0 mt-0.5" />
          <div>
            <p class="font-semibold text-[#2B2927]">
              Alamat Pengiriman Hadiah ({{ giftShipping.recipient_name }})
            </p>
            <p>{{ giftShipping.address }} • {{ giftShipping.phone }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
