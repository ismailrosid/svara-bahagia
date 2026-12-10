<script setup lang="ts">
import { ref } from 'vue'
import type { GiftAccount, GiftShippingAddress, RsvpWishItem } from '@/types/invitation'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import { Send, CheckCircle2, Copy, Check, Gift, Heart, MapPin } from 'lucide-vue-next'

const attendanceOptions = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan' },
]

const props = defineProps<{
  wishes: RsvpWishItem[]
  accounts: GiftAccount[]
  shippingAddress?: GiftShippingAddress
  submitting?: boolean
  defaultGuestName?: string
}>()

const emit = defineEmits<{
  submitRsvp: [payload: Omit<RsvpWishItem, 'id' | 'created_at'>]
}>()

const guestName = ref(
  props.defaultGuestName && props.defaultGuestName !== 'Tamu Undangan'
    ? props.defaultGuestName
    : ''
)
const attendance = ref<'hadir' | 'tidak_hadir' | 'ragu'>('hadir')
const guestCount = ref(1)
const message = ref('')
const errorMsg = ref<string | null>(null)
const sentSuccess = ref(false)
const copiedId = ref<string | null>(null)

const handleSubmit = () => {
  errorMsg.value = null
  if (!guestName.value.trim()) {
    errorMsg.value = 'Mohon isi nama Anda terlebih dahulu.'
    return
  }
  if (!message.value.trim()) {
    errorMsg.value = 'Mohon tuliskan ucapan dan doa.'
    return
  }
  emit('submitRsvp', {
    guest_name: guestName.value.trim(),
    attendance: attendance.value,
    guest_count: attendance.value === 'tidak_hadir' ? 0 : Math.max(1, guestCount.value),
    message: message.value.trim(),
  })
  message.value = ''
  sentSuccess.value = true
  setTimeout(() => {
    sentSuccess.value = false
  }, 3500)
}

const copyAcc = async (id: string, num: string) => {
  try {
    await navigator.clipboard.writeText(num.replace(/\s+/g, ''))
    copiedId.value = id
    setTimeout(() => {
      copiedId.value = null
    }, 2200)
  } catch {
    // ignore
  }
}

const attendanceLabel = (status: RsvpWishItem['attendance']) => {
  if (status === 'hadir') return 'Hadir'
  if (status === 'tidak_hadir') return 'Berhalangan'
  return 'Masih Ragu'
}
</script>

<template>
  <section id="bolon-rsvp" class="py-20 sm:py-26 px-5 sm:px-8 bg-[#FAF6EE]">
    <div class="max-w-5xl mx-auto space-y-20">
      <!-- RSVP & Wishes -->
      <div class="space-y-10">
        <div class="bolon-reveal text-center space-y-2.5">
          <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
            Konfirmasi &amp; Doa
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
            RSVP &amp; Ucapan Restu
          </h2>
          <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            class="lg:col-span-6 bolon-reveal rounded-2xl bg-[#F2EAD9] border-2 border-[#C49A45]/45 p-6 sm:p-8 space-y-4"
            @submit.prevent="handleSubmit"
          >
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                Nama Tamu
              </label>
              <input
                v-model="guestName"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#C49A45]/55 text-sm text-[#1C1917] focus:outline-none focus:border-[#7A1E24]"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                  Kehadiran
                </label>
                <CustomSelect
                  :model-value="attendance"
                  :options="attendanceOptions"
                  variant="bolon"
                  @update:model-value="(val) => (attendance = val as 'hadir' | 'tidak_hadir' | 'ragu')"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                  Jumlah Tamu
                </label>
                <input
                  v-model.number="guestCount"
                  type="number"
                  min="1"
                  max="10"
                  :disabled="attendance === 'tidak_hadir'"
                  class="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#C49A45]/55 text-sm text-[#1C1917] focus:outline-none focus:border-[#7A1E24] disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                Ucapan &amp; Doa
              </label>
              <textarea
                v-model="message"
                rows="3"
                placeholder="Tuliskan doa dan ucapan hangat Anda..."
                class="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#C49A45]/55 text-sm text-[#1C1917] focus:outline-none focus:border-[#7A1E24]"
              />
            </div>

            <p v-if="errorMsg" class="text-xs text-red-600 font-medium">{{ errorMsg }}</p>
            <p v-if="sentSuccess" class="inline-flex items-center gap-1.5 text-xs text-[#7A1E24] font-semibold">
              <CheckCircle2 class="w-4 h-4" />
              Konfirmasi dan ucapan Anda telah tersimpan.
            </p>

            <button
              type="submit"
              :disabled="submitting"
              class="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#7A1E24] text-[#FAF6EE] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#1C1917] transition-colors cursor-pointer"
            >
              <Send class="w-4 h-4 text-[#C49A45]" />
              {{ submitting ? 'Mengirim...' : 'Kirim Konfirmasi' }}
            </button>
          </form>

          <div class="lg:col-span-6 bolon-reveal space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
            <div
              v-for="wish in wishes"
              :key="wish.id"
              class="rounded-xl bg-[#F2EAD9] border border-[#C49A45]/35 p-5 space-y-2"
            >
              <div class="flex items-center justify-between gap-2">
                <h4 class="font-serif text-base font-bold text-[#1C1917] flex items-center gap-1.5">
                  <Heart class="w-3.5 h-3.5 text-[#7A1E24] fill-[#7A1E24]" />
                  {{ wish.guest_name }}
                </h4>
                <span class="px-2.5 py-0.5 rounded-md bg-[#7A1E24]/12 text-[10px] font-semibold text-[#7A1E24]">
                  {{ attendanceLabel(wish.attendance) }}
                </span>
              </div>
              <p class="text-xs sm:text-sm text-[#5C4033] leading-relaxed">{{ wish.message }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Wedding Gift -->
      <div id="bolon-gift" class="space-y-8">
        <div class="bolon-reveal text-center space-y-2.5">
          <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A1E24]">
            Tanda Kasih
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
            Wedding Gift
          </h2>
          <div class="w-16 h-0.5 bg-[#C49A45] mx-auto" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="acc in accounts"
            :key="acc.id"
            class="bolon-reveal rounded-2xl bg-[#F2EAD9] border-2 border-[#C49A45]/45 p-6 sm:p-7 space-y-4"
          >
            <div class="flex items-center justify-between">
              <span class="font-serif text-xl font-bold text-[#1C1917]">{{ acc.bank_name }}</span>
              <Gift class="w-5 h-5 text-[#7A1E24]" />
            </div>
            <div>
              <p class="text-xs text-[#5C4033]">Nomor Rekening</p>
              <p class="font-mono text-lg sm:text-xl font-bold text-[#1C1917] mt-0.5">{{ acc.account_number }}</p>
              <p class="text-xs text-[#7A1E24] font-semibold mt-1">a.n. {{ acc.account_holder }}</p>
            </div>
            <button
              type="button"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAF6EE] border border-[#C49A45]/55 text-xs font-semibold text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              @click="copyAcc(acc.id, acc.account_number)"
            >
              <Check v-if="copiedId === acc.id" class="w-3.5 h-3.5" />
              <Copy v-else class="w-3.5 h-3.5" />
              {{ copiedId === acc.id ? 'Nomor Tersalin' : 'Salin Nomor Rekening' }}
            </button>
          </article>
        </div>

        <div
          v-if="shippingAddress"
          class="bolon-reveal rounded-2xl bg-[#F2EAD9]/85 border border-[#C49A45]/40 p-6 text-center space-y-1.5"
        >
          <p class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#7A1E24]">
            <MapPin class="w-3.5 h-3.5" />
            Alamat Pengiriman Hadiah
          </p>
          <p class="font-serif text-lg font-bold text-[#1C1917]">{{ shippingAddress.recipient_name }}</p>
          <p class="text-xs sm:text-sm text-[#5C4033]">
            {{ shippingAddress.address }} ({{ shippingAddress.phone }})
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
