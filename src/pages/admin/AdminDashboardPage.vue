<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  LayoutDashboard,
  Home,
  Info,
  Sparkles,
  Package,
  Image as ImageIcon,
  MessageSquareQuote,
  HelpCircle,
  Phone,
  FolderKanban,
  LayoutTemplate,
  Camera,
  MailOpen,
  ShoppingBag,
  CreditCard,
  Receipt,
  Users,
  ShieldCheck,
  Settings,
  ScrollText,
  Bell,
  ExternalLink,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Loader2,
} from 'lucide-vue-next'
import { adminService, setAdminApiErrorHandler, type AdminStoreState } from '@/services/admin.service'
import type { AdminPermission, AdminSectionKey } from '@/types/admin'
import logoIcon from '@/assets/images/logo-icon.jpg'

import AdminOverviewTab from '@/components/admin/AdminOverviewTab.vue'
import AdminCmsTab from '@/components/admin/AdminCmsTab.vue'
import AdminInvitationsTab from '@/components/admin/AdminInvitationsTab.vue'
import TemplateStudioTab from '@/components/admin/template-studio/TemplateStudioTab.vue'
import AdminTransactionsTab from '@/components/admin/AdminTransactionsTab.vue'
import AdminSystemTab from '@/components/admin/AdminSystemTab.vue'

const route = useRoute()
const router = useRouter()
const session = ref(adminService.getSession())
const state = ref<AdminStoreState>(adminService.getState())
const activeSection = ref<AdminSectionKey>((route.params.section as AdminSectionKey) || 'dashboard')

watch(
  () => route.params.section,
  (sec) => {
    const next = (sec as AdminSectionKey) || 'dashboard'
    if (activeSection.value !== next) {
      activeSection.value = next
    }
  }
)
const isSidebarCollapsed = ref(false)
const isMobileDrawerOpen = ref(false)
const isNotifOpen = ref(false)
const isSyncing = ref(true)
const toast = ref<{ type: 'success' | 'error'; message: string } | null>(null)
let latestSectionRequestId = 0

async function loadSectionData(section: AdminSectionKey) {
  const reqId = ++latestSectionRequestId
  if (section === 'template-studio') {
    isSyncing.value = false
    return
  }
  isSyncing.value = true
  try {
    const nextState = await adminService.syncSection(section)
    if (reqId === latestSectionRequestId) {
      state.value = nextState
    }
  } catch {
    // fallback to cached local state
  } finally {
    if (reqId === latestSectionRequestId) {
      isSyncing.value = false
    }
  }
}

watch(activeSection, (nextSection) => {
  loadSectionData(nextSection)
})

onMounted(async () => {
  if (!session.value) {
    router.replace('/admin/login')
    return
  }
  setAdminApiErrorHandler((msg) => showToast('error', msg))
  await loadSectionData(activeSection.value)
})

async function toggleNotifications() {
  isNotifOpen.value = !isNotifOpen.value
  if (isNotifOpen.value) {
    try {
      state.value = await adminService.syncNotifications()
    } catch {
      // ignore
    }
  }
}

function showToast(type: 'success' | 'error', message: string) {
  toast.value = { type, message }
  setTimeout(() => {
    if (toast.value?.message === message) toast.value = null
  }, 3500)
}

function handleStateUpdate(nextState: AdminStoreState, message: string) {
  state.value = nextState
  showToast('success', message)
}

function handleError(message: string) {
  showToast('error', message)
}

function can(permission: AdminPermission): boolean {
  return adminService.hasPermission(permission)
}

interface MenuItem {
  key: AdminSectionKey
  label: string
  icon: unknown
  permission: AdminPermission
}

const menuGroups = computed<{ title: string; items: MenuItem[] }[]>(() => [
  {
    title: 'OVERVIEW',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, permission: 'dashboard.view' },
    ],
  },
  {
    title: 'WEBSITE CONTENT',
    items: [
      { key: 'homepage', label: 'Beranda', icon: Home, permission: 'homepage.manage' },
      { key: 'about', label: 'Tentang Kami', icon: Info, permission: 'about.manage' },
      { key: 'services', label: 'Layanan', icon: Sparkles, permission: 'services.manage' },
      { key: 'packages', label: 'Paket & Harga', icon: Package, permission: 'packages.manage' },
      { key: 'portfolio', label: 'Portfolio', icon: ImageIcon, permission: 'portfolio.manage' },
      { key: 'testimonials', label: 'Testimoni', icon: MessageSquareQuote, permission: 'testimonials.manage' },
      { key: 'faq', label: 'FAQ', icon: HelpCircle, permission: 'faq.manage' },
      { key: 'contact', label: 'Kontak & Footer', icon: Phone, permission: 'contact.manage' },
    ],
  },
  {
    title: 'INVITATION MANAGEMENT',
    items: [
      { key: 'categories', label: 'Kategori Undangan', icon: FolderKanban, permission: 'categories.manage' },
      { key: 'templates', label: 'Template Undangan', icon: LayoutTemplate, permission: 'templates.manage' },
      { key: 'template-studio', label: 'Template Studio', icon: Camera, permission: 'templates.view' },
      { key: 'invitations', label: 'Data Undangan', icon: MailOpen, permission: 'invitations.view' },
    ],
  },
  {
    title: 'TRANSACTION MANAGEMENT',
    items: [
      { key: 'orders', label: 'Pesanan', icon: ShoppingBag, permission: 'orders.view' },
      { key: 'payment-methods', label: 'Metode Pembayaran', icon: CreditCard, permission: 'payments.view' },
      { key: 'transactions', label: 'Transaksi', icon: Receipt, permission: 'payments.view' },
    ],
  },
  {
    title: 'SYSTEM MANAGEMENT',
    items: [
      { key: 'users', label: 'Admin & Pengguna', icon: Users, permission: 'users.manage' },
      { key: 'roles', label: 'Roles & Permissions', icon: ShieldCheck, permission: 'roles.manage' },
      { key: 'settings', label: 'Pengaturan Website', icon: Settings, permission: 'settings.view' },
      { key: 'activity-logs', label: 'Activity Log', icon: ScrollText, permission: 'activity_logs.view' },
    ],
  },
])

const visibleGroups = computed(() =>
  menuGroups.value
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => can(i.permission)),
    }))
    .filter((g) => g.items.length > 0)
)

const activeLabel = computed(() => {
  for (const g of menuGroups.value) {
    const found = g.items.find((i) => i.key === activeSection.value)
    if (found) return found.label
  }
  return 'Dashboard'
})

const unreadCount = computed(
  () => state.value.notifications.filter((n) => !n.is_read).length
)

const cmsSections: AdminSectionKey[] = [
  'homepage',
  'about',
  'services',
  'packages',
  'portfolio',
  'testimonials',
  'faq',
  'contact',
  'footer',
]
const invitationSections: AdminSectionKey[] = ['categories', 'templates', 'invitations']
const transactionSections: AdminSectionKey[] = ['orders', 'payment-methods', 'transactions']
const systemSections: AdminSectionKey[] = ['users', 'roles', 'settings', 'activity-logs']

function selectSection(key: AdminSectionKey) {
  activeSection.value = key
  isMobileDrawerOpen.value = false
  if (route.params.section !== key) {
    router.push(`/admin/${key}`)
  }
}

function markNotificationsRead() {
  state.value = adminService.markAllNotificationsRead()
  isNotifOpen.value = false
}

async function handleLogout() {
  await adminService.logoutAsync()
  router.push('/admin/login')
}
</script>

<template>
  <div v-if="session" class="min-h-screen bg-[#FFF9F2] text-[#292329] flex">
    <!-- MOBILE OVERLAY -->
    <div
      v-if="isMobileDrawerOpen"
      class="fixed inset-0 z-40 bg-[#292329]/50 lg:hidden"
      @click="isMobileDrawerOpen = false"
    />

    <!-- SIDEBAR -->
    <aside
      class="fixed lg:sticky top-0 bottom-0 left-0 z-50 h-screen self-start bg-white border-r border-[#EEE5E1] flex flex-col transition-all duration-300 shrink-0"
      :class="[
        isSidebarCollapsed ? 'lg:w-20' : 'lg:w-68',
        isMobileDrawerOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0',
      ]"
    >
      <!-- Sidebar Brand Header -->
      <div class="h-20 px-4 border-b border-[#EEE5E1] flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-3 overflow-hidden">
          <img :src="logoIcon" alt="SVARA BAHAGIA" class="w-10 h-10 rounded-xl object-cover border border-[#EEE5E1] shrink-0" />
          <div v-if="!isSidebarCollapsed" class="min-w-0">
            <p class="font-serif text-base font-bold text-[#322633] truncate">SVARA BAHAGIA</p>
            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E98EAD]">Administration</p>
          </div>
        </div>

        <button
          type="button"
          class="hidden lg:flex p-1.5 rounded-lg text-[#827A7C] hover:bg-[#FFF9F2] hover:text-[#322633] cursor-pointer"
          :title="isSidebarCollapsed ? 'Perluas Sidebar' : 'Perkecil Sidebar'"
          @click="isSidebarCollapsed = !isSidebarCollapsed"
        >
          <PanelLeftOpen v-if="isSidebarCollapsed" class="w-4 h-4" />
          <PanelLeftClose v-else class="w-4 h-4" />
        </button>

        <button
          type="button"
          class="lg:hidden p-1.5 rounded-lg text-[#827A7C] cursor-pointer"
          @click="isMobileDrawerOpen = false"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        <div v-for="group in visibleGroups" :key="group.title" class="space-y-1">
          <p
            v-if="!isSidebarCollapsed"
            class="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#827A7C] mb-1.5"
          >
            {{ group.title }}
          </p>
          <button
            v-for="item in group.items"
            :key="item.key"
            type="button"
            :title="item.label"
            class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeSection === item.key
                ? 'bg-[#322633] text-[#FFF9F2] shadow-xs'
                : 'text-[#292329] hover:bg-[#FFF9F2] hover:text-[#322633]'
            "
            @click="selectSection(item.key)"
          >
            <component
              :is="item.icon"
              class="w-4 h-4 shrink-0"
              :class="activeSection === item.key ? 'text-[#E98EAD]' : 'text-[#827A7C]'"
            />
            <span v-if="!isSidebarCollapsed" class="truncate">{{ item.label }}</span>
          </button>
        </div>
      </nav>
    </aside>

    <!-- MAIN SHELL -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- TOPBAR -->
      <header class="sticky top-0 z-30 min-h-16 sm:min-h-20 py-2.5 bg-[#FFF9F2]/90 backdrop-blur-md border-b border-[#EEE5E1] px-4 sm:px-8 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <button
            type="button"
            class="lg:hidden p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#322633] shrink-0 cursor-pointer"
            @click="isMobileDrawerOpen = true"
          >
            <Menu class="w-5 h-5" />
          </button>
          <div class="min-w-0 flex-1">
            <p class="text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#827A7C] truncate">
              Admin / {{ activeLabel }}
            </p>
            <h1 class="font-serif text-base sm:text-2xl font-bold text-[#322633] truncate leading-tight">
              {{ activeLabel }}
            </h1>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <!-- Public Website Shortcut -->
          <router-link
            to="/"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] transition-colors"
          >
            <span>Website Publik</span>
            <ExternalLink class="w-3.5 h-3.5 text-[#E98EAD]" />
          </router-link>

          <!-- Notification Bell -->
          <div class="relative">
            <button
              type="button"
              class="relative w-10 h-10 rounded-xl bg-white border border-[#EEE5E1] flex items-center justify-center text-[#322633] hover:border-[#E98EAD] cursor-pointer"
              @click="toggleNotifications"
            >
              <Bell class="w-4 h-4" />
              <span
                v-if="unreadCount > 0"
                class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D96C75] text-white text-[10px] font-bold flex items-center justify-center"
              >
                {{ unreadCount }}
              </span>
            </button>

            <div
              v-if="isNotifOpen"
              class="fixed inset-x-4 top-[4.5rem] sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-80 rounded-2xl bg-white border border-[#EEE5E1] shadow-2xl p-4 space-y-3 z-50"
            >
              <div class="flex items-center justify-between border-b border-[#EEE5E1] pb-2">
                <p class="text-xs font-bold text-[#322633]">Notifikasi</p>
                <button type="button" class="text-[11px] font-semibold text-[#E98EAD] cursor-pointer" @click="markNotificationsRead">
                  Tandai Dibaca
                </button>
              </div>
              <div class="space-y-2 max-h-60 overflow-y-auto">
                <div
                  v-for="n in state.notifications"
                  :key="n.id"
                  class="rounded-xl p-3 text-xs space-y-0.5"
                  :class="n.is_read ? 'bg-[#FFF9F2]/60 text-[#827A7C]' : 'bg-[#F3B4C8]/20 text-[#292329]'"
                >
                  <p class="font-bold">{{ n.title }}</p>
                  <p>{{ n.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Profile & Logout -->
          <div class="flex items-center gap-2.5 pl-2 border-l border-[#EEE5E1]">
            <div class="w-9 h-9 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-bold flex items-center justify-center">
              {{ session.user.avatar_initials }}
            </div>
            <div class="hidden md:block text-left">
              <p class="text-xs font-bold text-[#322633]">{{ session.user.name }}</p>
              <p class="text-[10px] text-[#827A7C] uppercase">
                {{ session.user.role === 'super_admin' ? 'Super Admin' : 'Admin Staff' }}
              </p>
            </div>
            <button
              type="button"
              class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#D96C75] hover:bg-[#D96C75]/10 cursor-pointer"
              title="Logout"
              @click="handleLogout"
            >
              <LogOut class="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <!-- MAIN CONTENT -->
      <main class="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto relative">
        <div
          v-if="isSyncing"
          class="rounded-2xl bg-white border border-[#EEE5E1] p-16 flex flex-col items-center justify-center gap-3 text-center"
        >
          <Loader2 class="w-8 h-8 animate-spin text-[#E98EAD]" />
          <p class="font-serif text-lg font-bold text-[#322633]">Memuat Data Studio...</p>
          <p class="text-xs text-[#827A7C]">Menyinkronkan data terbaru dari server Laravel.</p>
        </div>

        <AdminOverviewTab
          v-else-if="activeSection === 'dashboard'"
          :state="state"
          @navigate="selectSection"
        />

        <AdminCmsTab
          v-else-if="cmsSections.includes(activeSection)"
          :section="activeSection"
          :state="state"
          @updated="handleStateUpdate"
          @error="handleError"
        />

        <AdminInvitationsTab
          v-else-if="invitationSections.includes(activeSection)"
          :section="activeSection"
          :state="state"
          @updated="handleStateUpdate"
          @error="handleError"
        />

        <TemplateStudioTab
          v-else-if="activeSection === 'template-studio'"
          @toast="showToast"
        />

        <AdminTransactionsTab
          v-else-if="transactionSections.includes(activeSection)"
          :section="activeSection"
          :state="state"
          @updated="handleStateUpdate"
          @error="handleError"
        />

        <AdminSystemTab
          v-else-if="systemSections.includes(activeSection)"
          :section="activeSection"
          :state="state"
          @updated="handleStateUpdate"
          @error="handleError"
        />
      </main>
    </div>

    <!-- TOAST -->
    <Teleport to="body">
      <div
        v-if="toast"
        class="fixed bottom-5 right-5 z-50 px-5 py-3.5 rounded-2xl shadow-xl text-xs sm:text-sm font-semibold text-white"
        :class="toast.type === 'success' ? 'bg-[#399B79]' : 'bg-[#D96C75]'"
      >
        {{ toast.message }}
      </div>
    </Teleport>
  </div>
</template>
