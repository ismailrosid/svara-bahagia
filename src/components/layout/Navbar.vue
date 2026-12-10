<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu, X, ArrowRight } from 'lucide-vue-next'
import logoIcon from '@/assets/images/logo-icon.jpg'

const emit = defineEmits<{
  openInquiry: []
}>()

const route = useRoute()
const router = useRouter()

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const activeHash = ref('#home')

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Koleksi', href: '#collections' },
  { label: 'Paket', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 36

  const scrollPos = window.scrollY + 140
  for (let i = navLinks.length - 1; i >= 0; i--) {
    const id = navLinks[i].href.slice(1)
    const el = document.getElementById(id)
    if (el && el.offsetTop <= scrollPos) {
      activeHash.value = navLinks[i].href
      break
    }
  }
}

const selectLink = (href: string, e?: Event) => {
  activeHash.value = href
  mobileMenuOpen.value = false
  if (route.path !== '/') {
    e?.preventDefault()
    router.push({ path: '/', hash: href })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-40 pointer-events-none transition-all duration-300',
      isScrolled ? 'pt-0 px-0' : 'pt-4 sm:pt-5 px-4 sm:px-6',
    ]"
  >
    <nav
      :class="[
        'pointer-events-auto mx-auto border transition-all duration-350 ease-out',
        isScrolled
          ? 'max-w-full rounded-none border-x-0 border-t-0 border-b border-[#F48FB1]/40 bg-[#FFF8F0]/95 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(57,43,56,0.14)]'
          : 'max-w-[1320px] rounded-[22px] bg-[#FFF8F0]/70 backdrop-blur-xs border-[#392B38]/8 shadow-none px-6 lg:px-8',
      ]"
      aria-label="Primary Navigation"
    >
      <div
        :class="[
          'mx-auto flex items-center justify-between gap-4 transition-all duration-300',
          isScrolled
            ? 'max-w-[1320px] px-6 lg:px-8 h-[68px] sm:h-[72px]'
            : 'h-[76px] sm:h-[82px]',
        ]"
      >
        <!-- Left: Brand Logo -->
        <a
          href="#home"
          class="flex items-center gap-3 group shrink-0"
          @click="selectLink('#home')"
        >
          <span
            :class="[
              'rounded-xl overflow-hidden flex items-center justify-center transition-all duration-300 group-hover:scale-105 bg-[#FFF8F0]',
              isScrolled
                ? 'w-9 h-9 border border-[#F48FB1]/50 shadow-xs'
                : 'w-10 h-10 border border-[#F48FB1]/40 shadow-xs',
            ]"
          >
            <img
              :src="logoIcon"
              alt="Logo SVARA BAHAGIA"
              class="w-full h-full object-cover"
            />
          </span>
          <div class="leading-none">
            <span
              :class="[
                'block font-serif font-bold tracking-tight text-[#392B38] transition-all duration-300',
                isScrolled ? 'text-base sm:text-[19px]' : 'text-lg sm:text-[21px]',
              ]"
            >
              SVARA BAHAGIA
            </span>
            <span
              class="block font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#806B77] mt-1"
            >
              INVITATION STUDIO
            </span>
          </div>
        </a>

        <!-- Center: Editorial Navigation Links -->
        <ul class="hidden lg:flex items-center gap-5 xl:gap-8 text-[14px] font-medium">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              :class="[
                'relative py-2 transition-colors duration-250',
                activeHash === link.href
                  ? 'text-[#392B38] font-semibold'
                  : 'text-[#392B38]/75 hover:text-[#F48FB1]',
              ]"
              @click="selectLink(link.href, $event)"
            >
              {{ link.label }}
              <span
                :class="[
                  'absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#F48FB1] transition-all duration-300 origin-center',
                  activeHash === link.href ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0',
                ]"
              />
            </a>
          </li>
        </ul>

        <!-- Right: CTA Button & Mobile Toggle -->
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            :class="[
              'group hidden sm:inline-flex items-center gap-2 rounded-2xl text-sm font-semibold hover:scale-[1.03] active:scale-[0.99] transition-all duration-250 cursor-pointer',
              isScrolled
                ? 'px-4 py-2 bg-[#F48FB1] text-[#392B38] shadow-xs hover:bg-[#392B38] hover:text-[#FFF8F0]'
                : 'px-5 py-2.5 bg-[#392B38] text-[#FFF8F0] shadow-xs',
            ]"
            @click="emit('openInquiry')"
          >
            <span>Buat Undanganmu</span>
            <ArrowRight
              :class="[
                'w-4 h-4 transition-transform duration-250 group-hover:translate-x-1',
                isScrolled ? 'text-[#392B38] group-hover:text-[#F48FB1]' : 'text-[#F48FB1]',
              ]"
            />
          </button>

          <button
            type="button"
            class="lg:hidden w-10 h-10 rounded-xl bg-white/85 border border-[#F48FB1]/35 flex items-center justify-center text-[#392B38] hover:bg-[#F48FB1]/20 transition-colors cursor-pointer"
            :aria-expanded="mobileMenuOpen"
            aria-label="Toggle navigation menu"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <X v-if="mobileMenuOpen" class="w-5 h-5" />
            <Menu v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Mobile & Tablet Navigation Panel -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="mobileMenuOpen"
          class="lg:hidden pb-5 pt-3 border-t border-[#F48FB1]/25 flex flex-col gap-1.5"
        >
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            :class="[
              'px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between',
              activeHash === link.href
                ? 'bg-[#F48FB1]/15 text-[#392B38] font-semibold'
                : 'text-[#392B38]/80 hover:bg-[#F48FB1]/10 hover:text-[#392B38]',
            ]"
            @click="selectLink(link.href)"
          >
            <span>{{ link.label }}</span>
            <span
              v-if="activeHash === link.href"
              class="w-1.5 h-1.5 rounded-full bg-[#F48FB1]"
            />
          </a>

          <button
            type="button"
            class="group sm:hidden mt-2 w-full py-3 px-4 rounded-xl bg-[#392B38] text-[#FFF8F0] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#392B38]/95 transition-colors cursor-pointer"
            @click="
              mobileMenuOpen = false;
              emit('openInquiry')
            "
          >
            <span>Buat Undanganmu</span>
            <ArrowRight class="w-4 h-4 text-[#F48FB1] transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </Transition>
    </nav>
  </header>
</template>
