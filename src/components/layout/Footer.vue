<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Instagram, MessageCircle, Heart } from 'lucide-vue-next'
import logoIcon from '@/assets/images/logo-icon.jpg'
import PaymentBrandLogo from '@/components/payment/PaymentBrandLogo.vue'
import { paymentService } from '@/services/payment.service'
import { usePublicContent } from '@/composables/usePublicContent'
import type { PaymentMethod } from '@/types/commerce'

const route = useRoute()
const router = useRouter()
const { contactFooter, loadPublicContent } = usePublicContent()

const paymentMethods = ref<PaymentMethod[]>([])

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Koleksi', href: '#collections' },
  { label: 'Paket', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
]

const serviceLinks = [
  'Undangan Wedding',
  'Undangan Engagement',
  'Undangan Birthday',
  'Undangan Khitanan & Aqiqah',
  'Anniversary & Acara Spesial',
]

const navigateSection = (href: string, e: Event) => {
  if (route.path !== '/') {
    e.preventDefault()
    router.push({ path: '/', hash: href })
  }
}

onMounted(async () => {
  loadPublicContent()
  try {
    const all = await paymentService.fetchPaymentMethods()
    paymentMethods.value = all.filter((m) => m.is_active && m.is_available !== false)
  } catch {
    paymentMethods.value = []
  }
})
</script>

<template>
  <footer class="relative bg-[#392B38] text-[#FFF8F0] pt-16 pb-10 overflow-hidden">
    <!-- Subtle pastel top border accent -->
    <div
      class="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#F48FB1] via-[#FFE082] to-[#B8E0D2]"
    />

    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
        <!-- Brand Column -->
        <div class="md:col-span-5 space-y-4">
          <a href="#home" class="inline-flex items-center gap-3">
            <span
              class="w-10 h-10 rounded-xl overflow-hidden bg-[#FFF8F0] border border-[#F48FB1]/40 flex items-center justify-center shrink-0"
            >
              <img
                :src="logoIcon"
                alt="Logo SVARA BAHAGIA"
                class="w-full h-full object-cover"
              />
            </span>
            <div>
              <span class="font-serif text-2xl font-bold tracking-tight text-[#FFF8F0]">
                SVARA BAHAGIA
              </span>
              <p class="text-[10px] uppercase tracking-[0.22em] text-[#F48FB1]">
                Digital Invitation Studio
              </p>
            </div>
          </a>

          <p class="text-sm text-[#FFF8F0]/75 max-w-sm leading-relaxed">
            {{ contactFooter.footer_description }}
          </p>

          <div class="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#F48FB1] hover:text-[#392B38] text-xs font-medium transition-colors"
            >
              <Instagram class="w-4 h-4" />
              Instagram
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#B8E0D2] hover:text-[#392B38] text-xs font-medium transition-colors"
            >
              <MessageCircle class="w-4 h-4" />
              WhatsApp
            </a>
            <router-link
              to="/admin/login"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FFE082] hover:text-[#392B38] text-xs font-medium transition-colors"
            >
              Admin Studio
            </router-link>
          </div>
        </div>

        <!-- Navigation Links -->
        <div class="md:col-span-3">
          <h4 class="font-serif text-lg font-semibold text-[#FFE082] mb-4">
            Jelajahi
          </h4>
          <ul class="space-y-2.5 text-sm text-[#FFF8F0]/80">
            <li v-for="link in navLinks" :key="link.href">
              <a
                :href="link.href"
                class="hover:text-[#F48FB1] transition-colors"
                @click="navigateSection(link.href, $event)"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Services Links -->
        <div class="md:col-span-4">
          <h4 class="font-serif text-lg font-semibold text-[#FFE082] mb-4">
            Layanan Perayaan
          </h4>
          <ul class="space-y-2.5 text-sm text-[#FFF8F0]/80">
            <li v-for="srv in serviceLinks" :key="srv">
              <a href="#services" class="hover:text-[#F48FB1] transition-colors">
                {{ srv }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Dynamic Payment Methods Logos Strip -->
      <div
        v-if="paymentMethods.length > 0"
        class="py-7 border-b border-white/10 space-y-4"
      >
        <div>
          <h4 class="font-serif text-lg font-semibold text-[#FFE082]">
            Metode Pembayaran
          </h4>
          <p class="text-xs text-[#FFF8F0]/65 mt-0.5">
            Didukung berbagai pilihan pembayaran yang praktis dan aman
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <PaymentBrandLogo
            v-for="method in paymentMethods"
            :key="method.code"
            :method="method"
          />
        </div>
      </div>

      <div
        class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/60"
      >
        <p>{{ contactFooter.copyright_text }}</p>
        <p class="inline-flex items-center gap-1.5">
          Dibuat dengan <Heart class="w-3.5 h-3.5 text-[#F48FB1] fill-[#F48FB1]" /> untuk setiap perayaan bahagia
        </p>
      </div>
    </div>
  </footer>
</template>
