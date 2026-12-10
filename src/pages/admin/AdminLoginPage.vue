<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, Mail, ArrowRight } from 'lucide-vue-next'
import { adminService } from '@/services/admin.service'
import logoIcon from '@/assets/images/logo-icon.jpg'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMsg = ref('')
const isLoading = ref(false)

async function handleLogin() {
  errorMsg.value = ''
  isLoading.value = true
  try {
    await adminService.loginAsync(email.value, password.value)
    router.push('/admin/dashboard')
  } catch (err) {
    errorMsg.value = err instanceof Error ? err.message : 'Gagal masuk ke dashboard.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#FFF9F2] text-[#292329] flex items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-md rounded-[28px] bg-white border border-[#EEE5E1] shadow-[0_24px_60px_-20px_rgba(50,38,51,0.16)] p-7 sm:p-10 space-y-7">
      <!-- Brand Header -->
      <div class="text-center space-y-3">
        <img
          :src="logoIcon"
          alt="SVARA BAHAGIA"
          class="w-14 h-14 mx-auto rounded-2xl object-cover border border-[#EEE5E1] shadow-xs"
        />
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E98EAD]">
            Invitation Studio
          </p>
          <h1 class="font-serif text-3xl font-bold text-[#322633] mt-0.5">
            SVARA BAHAGIA
          </h1>
          <p class="text-xs text-[#827A7C] mt-1">
            Admin Dashboard • Content &amp; Business Control
          </p>
        </div>
      </div>

      <!-- Login Form -->
      <form class="space-y-4" @submit.prevent="handleLogin">
        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1.5">Email Admin</label>
          <div class="relative">
            <Mail class="w-4 h-4 text-[#827A7C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              v-model="email"
              type="email"
              required
              placeholder="nama@svarabahagia.id"
              class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] pl-10 pr-4 py-3 text-sm text-[#292329] focus:outline-none focus:border-[#322633]"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1.5">Kata Sandi</label>
          <div class="relative">
            <Lock class="w-4 h-4 text-[#827A7C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              v-model="password"
              type="password"
              required
              placeholder="••••••••"
              class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] pl-10 pr-4 py-3 text-sm text-[#292329] focus:outline-none focus:border-[#322633]"
            />
          </div>
        </div>

        <p v-if="errorMsg" class="text-xs font-semibold text-[#D96C75]">
          {{ errorMsg }}
        </p>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#322633] text-[#FFF9F2] text-sm font-semibold hover:bg-[#292329] transition-colors cursor-pointer"
        >
          <span>{{ isLoading ? 'Memverifikasi...' : 'Masuk ke Dashboard' }}</span>
          <ArrowRight class="w-4 h-4 text-[#E98EAD]" />
        </button>
      </form>

      <div class="text-center pt-2 border-t border-[#EEE5E1]">
        <router-link to="/" class="text-xs font-semibold text-[#827A7C] hover:text-[#322633]">
          &larr; Kembali ke Website Publik SVARA BAHAGIA
        </router-link>
      </div>
    </div>
  </div>
</template>
