<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { EVENT_CATEGORIES } from '@/data/mockData'
import { X, Sparkles, CheckCircle2, Send } from 'lucide-vue-next'

const props = defineProps<{
  isOpen: boolean
  initialCategory?: string
  initialDesign?: string
}>()

const emit = defineEmits<{
  close: []
}>()

const name = ref('')
const eventType = ref('Wedding')
const eventDate = ref('')
const whatsapp = ref('')
const notes = ref('')
const submitted = ref(false)

watch(
  () => [props.isOpen, props.initialCategory, props.initialDesign],
  () => {
    if (props.isOpen) {
      submitted.value = false
      if (props.initialCategory && props.initialCategory !== 'All') {
        eventType.value = props.initialCategory
      }
      if (props.initialDesign) {
        notes.value = `Tertarik dengan desain "${props.initialDesign}".`
      }
    }
  }
)

const handleSubmit = () => {
  submitted.value = true
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#392B38]/55 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Create your digital invitation"
        @click.self="emit('close')"
      >
        <div
          class="relative w-full max-w-lg rounded-[28px] bg-[#FFF8F0] border border-[#F48FB1]/40 shadow-2xl p-6 sm:p-8"
        >
          <button
            type="button"
            class="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#392B38]/10 flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1] hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
            @click="emit('close')"
          >
            <X class="w-4 h-4" />
          </button>

          <div v-if="!submitted">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F48FB1]/20 text-xs font-semibold text-[#392B38] mb-3">
              <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
              Konsultasi SVARA BAHAGIA
            </div>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-[#392B38]">
              Yuk, Buat Undangan Spesialmu
            </h3>
            <p class="text-sm text-[#806B77] mt-1.5">
              Ceritakan sedikit tentang acaramu, dan tim kreatif kami akan menyiapkan konsep undangan yang paling pas.
            </p>

            <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
                  Nama Kamu / Pasangan
                </label>
                <input
                  v-model="name"
                  type="text"
                  required
                  placeholder="Contoh: Nadia & Rafi"
                  class="w-full px-4 py-3 rounded-2xl bg-white border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:border-[#F48FB1]"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
                    Jenis Acara
                  </label>
                  <select
                    v-model="eventType"
                    class="w-full px-4 py-3 rounded-2xl bg-white border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:border-[#F48FB1]"
                  >
                    <option
                      v-for="cat in EVENT_CATEGORIES.filter((c) => c !== 'All')"
                      :key="cat"
                      :value="cat"
                    >
                      {{ cat }}
                    </option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
                    Tanggal Acara
                  </label>
                  <input
                    v-model="eventDate"
                    type="date"
                    class="w-full px-4 py-3 rounded-2xl bg-white border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:border-[#F48FB1]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
                  Nomor WhatsApp
                </label>
                <input
                  v-model="whatsapp"
                  type="tel"
                  required
                  placeholder="0812 3456 7890"
                  class="w-full px-4 py-3 rounded-2xl bg-white border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:border-[#F48FB1]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-[#392B38] mb-1.5">
                  Tema atau Catatan Khusus
                </label>
                <textarea
                  v-model="notes"
                  rows="3"
                  placeholder="Ceritakan palet warna impian, suasana acara, atau inspirasi lainnya..."
                  class="w-full px-4 py-3 rounded-2xl bg-white border border-[#392B38]/15 text-sm text-[#392B38] focus:outline-none focus:border-[#F48FB1]"
                />
              </div>

              <button
                type="submit"
                class="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#392B38] text-white font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-all shadow-studio cursor-pointer"
              >
                <Send class="w-4 h-4" />
                Kirim Detail Acara
              </button>
            </form>
          </div>

          <div v-else class="py-8 text-center space-y-4">
            <div class="w-16 h-16 mx-auto rounded-full bg-[#B8E0D2]/60 flex items-center justify-center">
              <CheckCircle2 class="w-8 h-8 text-[#392B38]" />
            </div>
            <h3 class="font-serif text-3xl font-bold text-[#392B38]">
              Yeay! Detail Acaramu Sudah Kami Terima
            </h3>
            <p class="text-sm text-[#806B77] max-w-sm mx-auto leading-relaxed">
              Terima kasih, <span class="font-semibold text-[#392B38]">{{ name || 'Sahabat' }}</span>! Tim kami akan segera menghubungimu lewat WhatsApp untuk mulai merancang undangan {{ eventType }} impianmu.
            </p>
            <button
              type="button"
              class="mt-2 px-6 py-3 rounded-full bg-[#F48FB1] text-[#392B38] font-semibold hover:bg-[#392B38] hover:text-white transition-colors cursor-pointer"
              @click="emit('close')"
            >
              Kembali ke Halaman
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
