<script setup lang="ts">
import { ref, watch } from 'vue'
import { Plus, Trash2, Copy, Edit3, Save, Star } from 'lucide-vue-next'
import { adminService, type AdminStoreState } from '@/services/admin.service'
import StudioSelect from './template-studio/StudioSelect.vue'
import type {
  AdminAboutContent,
  AdminContactFooterContent,
  AdminFaqRecord,
  AdminHomepageContent,
  AdminPortfolioRecord,
  AdminSectionKey,
  AdminServiceRecord,
  AdminTestimonialRecord,
} from '@/types/admin'
import type { InvitationPackage } from '@/types/commerce'

const props = defineProps<{
  section: AdminSectionKey
  state: AdminStoreState
}>()

const emit = defineEmits<{
  updated: [state: AdminStoreState, message: string]
  error: [message: string]
}>()

const cloneItem = <T>(val: T): T => JSON.parse(JSON.stringify(val)) as T

// Local editable copies
const homepage = ref<AdminHomepageContent>(cloneItem(props.state.homepage))
const about = ref<AdminAboutContent>(cloneItem(props.state.about))
const contactFooter = ref<AdminContactFooterContent>(cloneItem(props.state.contactFooter))

watch(
  () => props.state,
  (val) => {
    homepage.value = cloneItem(val.homepage)
    about.value = cloneItem(val.about)
    contactFooter.value = cloneItem(val.contactFooter)
  },
  { deep: true }
)

function saveHomepage() {
  try {
    const next = adminService.updateHomepage(homepage.value)
    emit('updated', next, 'Konten Beranda berhasil diperbarui.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan Beranda.')
  }
}

function addHighlight() {
  homepage.value.highlights.push({
    id: `hl-${Date.now()}`,
    text: 'Fitur Unggulan Baru',
    is_active: true,
  })
}

function saveAbout() {
  try {
    const next = adminService.updateAbout(about.value)
    emit('updated', next, 'Konten Tentang Kami berhasil diperbarui.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan Tentang Kami.')
  }
}

function saveContactFooter() {
  try {
    const next = adminService.updateContactFooter(contactFooter.value)
    emit('updated', next, 'Konten Kontak & Footer berhasil diperbarui.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan Kontak & Footer.')
  }
}

// Service Modal Form
const editingService = ref<AdminServiceRecord | null>(null)
function openNewService() {
  editingService.value = {
    id: `srv-${Date.now()}`,
    name: '',
    slug: '',
    description: '',
    icon_name: 'Sparkles',
    features: ['Desain Custom'],
    sort_order: props.state.services.length + 1,
    is_featured: false,
    status: 'published',
  }
}
function saveService() {
  if (!editingService.value || !editingService.value.name.trim()) return
  try {
    const next = adminService.upsertService(editingService.value)
    editingService.value = null
    emit('updated', next, 'Layanan berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan layanan.')
  }
}
function removeService(id: string) {
  try {
    const next = adminService.deleteService(id)
    emit('updated', next, 'Layanan berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus layanan.')
  }
}

// Package Modal Form
const editingPackage = ref<InvitationPackage | null>(null)
const pkgFeaturesText = ref('')
function openEditPackage(pkg: InvitationPackage) {
  editingPackage.value = cloneItem(pkg)
  pkgFeaturesText.value = pkg.features.map((f) => f.label).join('\n')
}
function openNewPackage() {
  editingPackage.value = {
    id: `pkg-${Date.now()}`,
    name: '',
    slug: '',
    description: '',
    price: 150000,
    discounted_price: null,
    discount_percentage: null,
    thumbnail: null,
    category: 'Wedding',
    accent_color: '#F48FB1',
    features: [],
    is_popular: false,
    is_active: true,
    sort_order: props.state.packages.length + 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  pkgFeaturesText.value = 'Desain Undangan Digital\nRSVP Interaktif\nIntegrasi Google Maps'
}
function savePackage() {
  if (!editingPackage.value || !editingPackage.value.name.trim()) return
  try {
    const lines = pkgFeaturesText.value
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    editingPackage.value.features = lines.map((label, i) => ({
      id: `f-${Date.now()}-${i}`,
      key: `feature_${i}`,
      label,
      sort_order: i + 1,
    }))
    editingPackage.value.slug =
      editingPackage.value.slug.trim() ||
      editingPackage.value.name.toLowerCase().replace(/\s+/g, '-')
    editingPackage.value.updated_at = new Date().toISOString()

    const next = adminService.upsertPackage(editingPackage.value)
    editingPackage.value = null
    emit('updated', next, 'Paket & Harga berhasil disimpan (IDR).')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan paket.')
  }
}
function duplicatePkg(id: number | string) {
  try {
    const next = adminService.duplicatePackage(id)
    emit('updated', next, 'Paket berhasil diduplikasi.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menduplikasi paket.')
  }
}
function removePkg(id: number | string) {
  try {
    const next = adminService.deletePackage(id)
    emit('updated', next, 'Paket berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus paket.')
  }
}

// Portfolio Form
const editingPortfolio = ref<AdminPortfolioRecord | null>(null)
function openNewPortfolio() {
  editingPortfolio.value = {
    id: `pf-${Date.now()}`,
    title: '',
    category: 'Wedding',
    thumbnail_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    description: '',
    preview_url: '/invitation/mulyo',
    is_featured: false,
    sort_order: props.state.portfolios.length + 1,
    status: 'published',
  }
}
function savePortfolio() {
  if (!editingPortfolio.value || !editingPortfolio.value.title.trim()) return
  try {
    const next = adminService.upsertPortfolio(editingPortfolio.value)
    editingPortfolio.value = null
    emit('updated', next, 'Portfolio berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan portfolio.')
  }
}
function removePortfolio(id: string) {
  try {
    const next = adminService.deletePortfolio(id)
    emit('updated', next, 'Portfolio berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus portfolio.')
  }
}

// Testimonial Form
const editingTestimonial = ref<AdminTestimonialRecord | null>(null)
function openNewTestimonial() {
  editingTestimonial.value = {
    id: `tst-${Date.now()}`,
    customer_name: '',
    event_label: 'Wedding',
    quote: '',
    rating: 5,
    date_label: 'Desember 2026',
    is_published: true,
    sort_order: props.state.testimonials.length + 1,
  }
}
function saveTestimonial() {
  if (!editingTestimonial.value || !editingTestimonial.value.customer_name.trim()) return
  try {
    const next = adminService.upsertTestimonial(editingTestimonial.value)
    editingTestimonial.value = null
    emit('updated', next, 'Testimoni berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan testimoni.')
  }
}
function removeTestimonial(id: string) {
  try {
    const next = adminService.deleteTestimonial(id)
    emit('updated', next, 'Testimoni berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus testimoni.')
  }
}

// FAQ Form
const editingFaq = ref<AdminFaqRecord | null>(null)
function openNewFaq() {
  editingFaq.value = {
    id: `faq-${Date.now()}`,
    question: '',
    answer: '',
    category: 'Umum',
    sort_order: props.state.faqs.length + 1,
    is_published: true,
  }
}
function saveFaq() {
  if (!editingFaq.value || !editingFaq.value.question.trim()) return
  try {
    const next = adminService.upsertFaq(editingFaq.value)
    editingFaq.value = null
    emit('updated', next, 'FAQ berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan FAQ.')
  }
}
function removeFaq(id: string) {
  try {
    const next = adminService.deleteFaq(id)
    emit('updated', next, 'FAQ berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus FAQ.')
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- BERANDA -->
    <div v-if="section === 'homepage'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 sm:p-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EEE5E1] pb-4">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Pengaturan Konten Beranda</h2>
          <p class="text-xs text-[#827A7C]">Mengelola teks Hero, Highlight Features, dan Banner Promo tanpa mengubah layout utama.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="saveHomepage">
          <Save class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Perubahan</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1">Eyebrow / Badge Hero</label>
          <input v-model="homepage.hero_eyebrow" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1">Highlight Text</label>
          <input v-model="homepage.hero_highlight" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-semibold text-[#322633] mb-1">Headline Utama</label>
          <input v-model="homepage.hero_headline" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-semibold text-[#322633] mb-1">Deskripsi Hero</label>
          <textarea v-model="homepage.hero_description" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1">Primary CTA Label</label>
          <input v-model="homepage.hero_primary_cta_label" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#322633] mb-1">Secondary CTA Label</label>
          <input v-model="homepage.hero_secondary_cta_label" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
      </div>

      <!-- Highlight Features -->
      <div class="pt-4 border-t border-[#EEE5E1] space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#322633]">Highlight Features</h3>
          <button type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-[#322633] hover:text-[#E98EAD] cursor-pointer" @click="addHighlight">
            <Plus class="w-3.5 h-3.5" /><span>Tambah Item</span>
          </button>
        </div>
        <div v-for="(hl, idx) in homepage.highlights" :key="hl.id" class="flex items-center gap-2.5">
          <input v-model="hl.text" type="text" class="flex-1 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2 text-sm" />
          <label class="inline-flex items-center gap-1.5 text-xs font-semibold">
            <input v-model="hl.is_active" type="checkbox" class="accent-[#322633]" /> Aktif
          </label>
          <button type="button" class="p-2 text-[#D96C75] hover:bg-[#D96C75]/10 rounded-lg cursor-pointer" @click="homepage.highlights.splice(idx, 1)">
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Promo Banner -->
      <div class="pt-4 border-t border-[#EEE5E1] space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#322633]">Banner Promo</h3>
          <label class="inline-flex items-center gap-2 text-xs font-semibold">
            <input v-model="homepage.promo_active" type="checkbox" class="accent-[#322633]" /> Tampilkan Promo
          </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input v-model="homepage.promo_title" type="text" placeholder="Judul Promo" class="rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="homepage.promo_cta_label" type="text" placeholder="Label CTA Promo" class="rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="homepage.promo_description" rows="2" placeholder="Deskripsi Promo" class="md:col-span-2 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
      </div>
    </div>

    <!-- TENTANG KAMI -->
    <div v-else-if="section === 'about'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 sm:p-8 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EEE5E1] pb-4">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Pengaturan Tentang Kami</h2>
          <p class="text-xs text-[#827A7C]">Kelola narasi studio, visi, misi, dan cerita brand SVARA BAHAGIA.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="saveAbout">
          <Save class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Perubahan</span>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold mb-1">Judul Halaman</label>
          <input v-model="about.title" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Tagline</label>
          <input v-model="about.tagline" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-semibold mb-1">Deskripsi Studio</label>
          <textarea v-model="about.description" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-semibold mb-1">Cerita Brand</label>
          <textarea v-model="about.story" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Visi</label>
          <textarea v-model="about.vision" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Misi</label>
          <textarea v-model="about.mission" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
        </div>
      </div>
    </div>

    <!-- LAYANAN -->
    <div v-else-if="section === 'services'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen Layanan</h2>
          <p class="text-xs text-[#827A7C]">Tambah, ubah, dan atur status publikasi layanan studio.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewService">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Layanan</span>
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[520px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Urutan</th>
              <th class="py-2.5 pr-3">Nama Layanan</th>
              <th class="py-2.5 pr-3">Status</th>
              <th class="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.services.length === 0">
              <td colspan="4" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data layanan. Klik <strong>Tambah Layanan</strong> untuk menambahkan.
              </td>
            </tr>
            <tr v-for="srv in state.services" :key="srv.id">
              <td class="py-3 pr-3 font-semibold">#{{ srv.sort_order }}</td>
              <td class="py-3 pr-3">
                <p class="font-semibold text-[#322633]">{{ srv.name }}</p>
                <p class="text-xs text-[#827A7C]">{{ srv.description }}</p>
              </td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="srv.status === 'published' ? 'bg-[#399B79]/15 text-[#399B79]' : 'bg-[#827A7C]/15 text-[#827A7C]'">
                  {{ srv.status }}
                </span>
              </td>
              <td class="py-3 text-right space-x-1 whitespace-nowrap">
                <button type="button" class="p-2 rounded-lg hover:bg-[#FFF9F2] text-[#322633] cursor-pointer" @click="editingService = cloneItem(srv)">
                  <Edit3 class="w-4 h-4" />
                </button>
                <button type="button" class="p-2 rounded-lg hover:bg-[#D96C75]/10 text-[#D96C75] cursor-pointer" @click="removeService(srv.id)">
                  <Trash2 class="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- PAKET & HARGA -->
    <div v-else-if="section === 'packages'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen Paket &amp; Harga (IDR)</h2>
          <p class="text-xs text-[#827A7C]">Perubahan paket dan harga otomatis tercermin di halaman Paket &amp; Checkout publik.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewPackage">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Paket</span>
        </button>
      </div>

      <div
        v-if="state.packages.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada data paket &amp; harga. Klik <strong>Tambah Paket</strong> untuk menambahkan.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article
          v-for="pkg in state.packages"
          :key="pkg.id"
          class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-5 flex flex-col justify-between space-y-4"
        >
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase" :class="pkg.is_active ? 'bg-[#399B79]/15 text-[#399B79]' : 'bg-[#827A7C]/15 text-[#827A7C]'">
                {{ pkg.is_active ? 'Aktif' : 'Nonaktif' }}
              </span>
              <span v-if="pkg.is_popular" class="text-[10px] font-bold uppercase text-[#E98EAD]">Populer</span>
            </div>
            <h3 class="font-serif text-xl font-bold text-[#322633]">{{ pkg.name }}</h3>
            <p class="text-lg font-bold text-[#322633]">
              Rp{{ (pkg.discounted_price ?? pkg.price).toLocaleString('id-ID') }}
              <span v-if="pkg.discounted_price" class="text-xs line-through text-[#827A7C] font-normal ml-1">
                Rp{{ pkg.price.toLocaleString('id-ID') }}
              </span>
            </p>
            <p class="text-xs text-[#827A7C]">{{ pkg.description }}</p>
            <ul class="pt-2 space-y-1 text-xs text-[#292329]">
              <li v-for="f in pkg.features.slice(0, 4)" :key="f.id">• {{ f.label }}</li>
            </ul>
          </div>

          <div class="flex items-center gap-2 pt-3 border-t border-[#EEE5E1]">
            <button type="button" class="flex-1 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold hover:border-[#322633] cursor-pointer" @click="openEditPackage(pkg)">
              Edit
            </button>
            <button type="button" class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#322633] hover:border-[#E98EAD] cursor-pointer" title="Duplikasi Paket" @click="duplicatePkg(pkg.id)">
              <Copy class="w-4 h-4" />
            </button>
            <button type="button" class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#D96C75] hover:bg-[#D96C75]/10 cursor-pointer" title="Hapus Paket" @click="removePkg(pkg.id)">
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- PORTFOLIO -->
    <div v-else-if="section === 'portfolio'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen Portfolio</h2>
          <p class="text-xs text-[#827A7C]">Kelola karya kreatif studio yang ditampilkan di website publik.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewPortfolio">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Portfolio</span>
        </button>
      </div>

      <div
        v-if="state.portfolios.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada data portfolio. Klik <strong>Tambah Portfolio</strong> untuk menambahkan.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article v-for="pf in state.portfolios" :key="pf.id" class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] overflow-hidden flex flex-col justify-between">
          <img :src="pf.thumbnail_url" :alt="pf.title" class="w-full h-40 object-cover" />
          <div class="p-4 space-y-2 flex-1">
            <div class="flex items-center justify-between text-[10px] font-semibold uppercase">
              <span class="text-[#E98EAD]">{{ pf.category }}</span>
              <span :class="pf.status === 'published' ? 'text-[#399B79]' : 'text-[#827A7C]'">{{ pf.status }}</span>
            </div>
            <h3 class="font-serif text-base font-bold text-[#322633]">{{ pf.title }}</h3>
            <p class="text-xs text-[#827A7C]">{{ pf.description }}</p>
          </div>
          <div class="p-4 pt-0 flex items-center gap-2">
            <button type="button" class="flex-1 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingPortfolio = cloneItem(pf)">
              Edit
            </button>
            <button type="button" class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#D96C75] cursor-pointer" @click="removePortfolio(pf.id)">
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- TESTIMONI -->
    <div v-else-if="section === 'testimonials'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen Testimoni</h2>
          <p class="text-xs text-[#827A7C]">Kelola ulasan pelanggan yang ditampilkan di halaman beranda.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewTestimonial">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Testimoni</span>
        </button>
      </div>
      <div
        v-if="state.testimonials.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada data testimoni. Klik <strong>Tambah Testimoni</strong> untuk menambahkan.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article v-for="t in state.testimonials" :key="t.id" class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-5 space-y-2">
          <div class="flex items-center justify-between">
            <p class="font-bold text-sm text-[#322633]">{{ t.customer_name }}</p>
            <div class="flex items-center gap-0.5 text-[#D9A441]">
              <Star v-for="n in t.rating" :key="n" class="w-3.5 h-3.5 fill-current" />
            </div>
          </div>
          <p class="text-xs text-[#827A7C]">“{{ t.quote }}”</p>
          <div class="flex items-center justify-between pt-2">
            <span class="text-[11px] font-semibold" :class="t.is_published ? 'text-[#399B79]' : 'text-[#827A7C]'">
              {{ t.is_published ? 'Published' : 'Draft' }}
            </span>
            <div class="space-x-2">
              <button type="button" class="text-xs font-semibold text-[#322633] cursor-pointer" @click="editingTestimonial = cloneItem(t)">Edit</button>
              <button type="button" class="text-xs font-semibold text-[#D96C75] cursor-pointer" @click="removeTestimonial(t.id)">Hapus</button>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- FAQ -->
    <div v-else-if="section === 'faq'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen FAQ</h2>
          <p class="text-xs text-[#827A7C]">Kelola pertanyaan yang sering diajukan calon pelanggan.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewFaq">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah FAQ</span>
        </button>
      </div>
      <div
        v-if="state.faqs.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada data FAQ. Klik <strong>Tambah FAQ</strong> untuk menambahkan.
      </div>

      <div v-else class="space-y-3">
        <article v-for="f in state.faqs" :key="f.id" class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-5 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-semibold text-sm text-[#322633]">{{ f.question }}</h3>
            <div class="space-x-2 shrink-0">
              <button type="button" class="text-xs font-semibold text-[#322633] cursor-pointer" @click="editingFaq = cloneItem(f)">Edit</button>
              <button type="button" class="text-xs font-semibold text-[#D96C75] cursor-pointer" @click="removeFaq(f.id)">Hapus</button>
            </div>
          </div>
          <p class="text-xs text-[#827A7C]">{{ f.answer }}</p>
        </article>
      </div>
    </div>

    <!-- KONTAK & FOOTER -->
    <div v-else-if="section === 'contact' || section === 'footer'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 sm:p-8 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EEE5E1] pb-4">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Pengaturan Kontak &amp; Footer</h2>
          <p class="text-xs text-[#827A7C]">Perbarui nomor WhatsApp, email, media sosial, dan informasi footer.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="saveContactFooter">
          <Save class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Perubahan</span>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold mb-1">WhatsApp</label><input v-model="contactFooter.whatsapp" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">Email</label><input v-model="contactFooter.email" type="email" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div class="md:col-span-2"><label class="block text-xs font-semibold mb-1">Alamat Studio</label><input v-model="contactFooter.address" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">Instagram</label><input v-model="contactFooter.instagram" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">TikTok</label><input v-model="contactFooter.tiktok" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div class="md:col-span-2"><label class="block text-xs font-semibold mb-1">Deskripsi Footer</label><textarea v-model="contactFooter.footer_description" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div class="md:col-span-2"><label class="block text-xs font-semibold mb-1">Copyright</label><input v-model="contactFooter.copyright_text" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
      </div>
    </div>

    <!-- MODALS FOR CRUD -->
    <Teleport to="body">
      <!-- Service Modal -->
      <div v-if="editingService" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingService = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Layanan</h3>
          <input v-model="editingService.name" type="text" placeholder="Nama Layanan" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="editingService.description" rows="3" placeholder="Deskripsi" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between gap-3">
            <div class="w-40">
              <StudioSelect
                v-model="editingService.status"
                :options="[
                  { value: 'published', label: 'Published' },
                  { value: 'draft', label: 'Draft' },
                ]"
              />
            </div>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingService = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveService">Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Package Modal -->
      <div v-if="editingPackage" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingPackage = null">
        <div class="w-full max-w-lg rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Paket &amp; Harga (IDR)</h3>
          <input v-model="editingPackage.name" type="text" placeholder="Nama Paket" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold mb-1">Harga Normal (Rp)</label>
              <input v-model.number="editingPackage.price" type="number" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Harga Promo (Opsional)</label>
              <input v-model.number="editingPackage.discounted_price" type="number" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
          </div>
          <textarea v-model="editingPackage.description" rows="2" placeholder="Deskripsi Paket" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div>
            <label class="block text-xs font-semibold mb-1">Daftar Benefit (1 baris = 1 benefit)</label>
            <textarea v-model="pkgFeaturesText" rows="4" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          </div>
          <div class="flex items-center justify-between pt-2">
            <label class="inline-flex items-center gap-2 text-xs font-semibold">
              <input v-model="editingPackage.is_active" type="checkbox" class="accent-[#322633]" /> Paket Aktif
            </label>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingPackage = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="savePackage">Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Portfolio Modal -->
      <div v-if="editingPortfolio" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingPortfolio = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Portfolio</h3>
          <input v-model="editingPortfolio.title" type="text" placeholder="Judul Portfolio" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="editingPortfolio.category" type="text" placeholder="Kategori" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="editingPortfolio.preview_url" type="text" placeholder="URL Preview" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="editingPortfolio.description" rows="2" placeholder="Deskripsi" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between gap-3">
            <div class="w-40">
              <StudioSelect
                v-model="editingPortfolio.status"
                :options="[
                  { value: 'published', label: 'Published' },
                  { value: 'draft', label: 'Draft' },
                ]"
              />
            </div>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingPortfolio = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="savePortfolio">Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonial Modal -->
      <div v-if="editingTestimonial" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingTestimonial = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Testimoni</h3>
          <input v-model="editingTestimonial.customer_name" type="text" placeholder="Nama Pelanggan" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="editingTestimonial.event_label" type="text" placeholder="Acara (contoh: Wedding • Jakarta)" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="editingTestimonial.quote" rows="3" placeholder="Isi Testimoni" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex justify-end gap-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingTestimonial = null">Batal</button>
            <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveTestimonial">Simpan</button>
          </div>
        </div>
      </div>

      <!-- FAQ Modal -->
      <div v-if="editingFaq" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingFaq = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form FAQ</h3>
          <input v-model="editingFaq.question" type="text" placeholder="Pertanyaan" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="editingFaq.answer" rows="3" placeholder="Jawaban" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex justify-end gap-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingFaq = null">Batal</button>
            <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveFaq">Simpan</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
