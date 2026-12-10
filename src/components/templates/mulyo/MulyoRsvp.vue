<script setup lang="ts">
import { ref } from 'vue'
import type { RsvpWishItem } from '@/types/invitation'
import CustomSelect from '@/components/ui/CustomSelect.vue'
import MulyoSectionHeading from './MulyoSectionHeading.vue'
import MulyoButton from './MulyoButton.vue'
import { Send, CheckCircle2, Heart } from 'lucide-vue-next'

const attendanceOptions = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
  { value: 'tidak_hadir', label: 'Berhalangan' },
]

const props = defineProps<{
  wishes: RsvpWishItem[]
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

const handleSubmit = () => {
  errorMsg.value = null
  if (!guestName.value.trim()) {
    errorMsg.value = 'Mohon isi nama Anda terlebih dahulu.'
    return
  }
  if (!message.value.trim()) {
    errorMsg.value = 'Mohon tuliskan ucapan atau doa untuk kedua mempelai.'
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

const attendanceLabel = (status: RsvpWishItem['attendance']) => {
  if (status === 'hadir') return 'Akan Hadir'
  if (status === 'tidak_hadir') return 'Berhalangan Hadir'
  return 'Masih Ragu'
}
</script>

<template>
  <section id="mulyo-rsvp" class="py-20 sm:py-26 px-5 bg-[#F5EFE6]/70">
    <div class="max-w-4xl mx-auto space-y-12">
      <div class="mulyo-reveal">
        <MulyoSectionHeading
          eyebrow="Konfirmasi &amp; Doa"
          title="RSVP &amp; Ucapan"
          subtitle="Konfirmasikan kehadiran Anda dan tuliskan doa terbaik untuk perjalanan baru kami."
        />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <!-- Form -->
        <form
          class="lg:col-span-6 mulyo-reveal rounded-[28px] bg-[#FAF6EF] border border-[#7C9070]/25 p-6 sm:p-7 space-y-4 shadow-xs"
          @submit.prevent="handleSubmit"
        >
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-[#3D3028] mb-1.5">
              Nama Tamu
            </label>
            <input
              v-model="guestName"
              type="text"
              placeholder="Contoh: Nadia & Rafi"
              class="w-full px-4 py-3 rounded-2xl bg-white border border-[#7C9070]/25 text-sm text-[#3D3028] focus:outline-none focus:border-[#5F6F52]"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#3D3028] mb-1.5">
                Kehadiran
              </label>
              <CustomSelect
                :model-value="attendance"
                :options="attendanceOptions"
                variant="mulyo"
                @update:model-value="(val) => (attendance = val as 'hadir' | 'tidak_hadir' | 'ragu')"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#3D3028] mb-1.5">
                Jumlah Tamu
              </label>
              <input
                v-model.number="guestCount"
                type="number"
                min="1"
                max="10"
                :disabled="attendance === 'tidak_hadir'"
                class="w-full px-4 py-3 rounded-2xl bg-white border border-[#7C9070]/25 text-sm text-[#3D3028] focus:outline-none focus:border-[#5F6F52] disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-[#3D3028] mb-1.5">
              Ucapan &amp; Doa
            </label>
            <textarea
              v-model="message"
              rows="3"
              placeholder="Tuliskan ucapan selamat dan doa terbaik Anda..."
              class="w-full px-4 py-3 rounded-2xl bg-white border border-[#7C9070]/25 text-sm text-[#3D3028] focus:outline-none focus:border-[#5F6F52]"
            />
          </div>

          <p v-if="errorMsg" class="text-xs text-red-600 font-medium">
            {{ errorMsg }}
          </p>

          <p
            v-if="sentSuccess"
            class="inline-flex items-center gap-1.5 text-xs text-[#5F6F52] font-semibold"
          >
            <CheckCircle2 class="w-4 h-4" />
            Terima kasih! Konfirmasi dan ucapan Anda telah tersimpan.
          </p>

          <MulyoButton type="submit" class="w-full" :disabled="submitting">
            <Send class="w-4 h-4" />
            {{ submitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}
          </MulyoButton>
        </form>

        <!-- Wishes List -->
        <div class="lg:col-span-6 mulyo-reveal space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
          <div
            v-for="wish in wishes"
            :key="wish.id"
            class="rounded-2xl bg-[#FAF6EF] border border-[#7C9070]/20 p-5 space-y-2 shadow-xs"
          >
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-serif text-base font-bold text-[#3D3028] flex items-center gap-1.5">
                <Heart class="w-3.5 h-3.5 text-[#D8A7B1] fill-[#D8A7B1]" />
                {{ wish.guest_name }}
              </h4>
              <span
                class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#7C9070]/15 text-[#5F6F52]"
              >
                {{ attendanceLabel(wish.attendance) }}
              </span>
            </div>
            <p class="text-xs sm:text-sm text-[#7A6A5C] leading-relaxed">
              {{ wish.message }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
