<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Trash2, Edit3, ExternalLink } from 'lucide-vue-next'
import { adminService, type AdminStoreState } from '@/services/admin.service'
import StudioSelect from './template-studio/StudioSelect.vue'
import type { AdminSectionKey, AdminTemplateRecord } from '@/types/admin'
import type { EventCategoryRecord } from '@/types/commerce'

const props = defineProps<{
  section: AdminSectionKey
  state: AdminStoreState
}>()

const emit = defineEmits<{
  updated: [state: AdminStoreState, message: string]
  error: [message: string]
}>()

const cloneItem = <T>(val: T): T => JSON.parse(JSON.stringify(val)) as T

// Category Form
const editingCategory = ref<EventCategoryRecord | null>(null)
function openNewCategory() {
  editingCategory.value = {
    id: `cat-${Date.now()}`,
    name: '',
    slug: '',
    description: '',
    is_active: true,
    sort_order: props.state.categories.length + 1,
  }
}
function saveCategory() {
  if (!editingCategory.value || !editingCategory.value.name.trim()) return
  try {
    editingCategory.value.slug =
      editingCategory.value.slug.trim() ||
      editingCategory.value.name.toLowerCase().replace(/\s+/g, '-')
    const next = adminService.upsertCategory(editingCategory.value)
    editingCategory.value = null
    emit('updated', next, 'Kategori undangan berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan kategori.')
  }
}
function removeCategory(id: number | string) {
  try {
    const next = adminService.deleteCategory(id)
    emit('updated', next, 'Kategori undangan berhasil dihapus.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menghapus kategori.')
  }
}

// Template Form
const editingTemplate = ref<AdminTemplateRecord | null>(null)
function openNewTemplate() {
  editingTemplate.value = {
    id: `tpl-${Date.now()}`,
    name: '',
    slug: '',
    category: 'Wedding',
    preview_url: '/invitation/mulyo',
    description: '',
    tier: 'free',
    badge: 'Free',
    is_featured: false,
    sort_order: props.state.templates.length + 1,
    status: 'published',
  }
}
function saveTemplate() {
  if (!editingTemplate.value || !editingTemplate.value.name.trim()) return
  try {
    editingTemplate.value.slug =
      editingTemplate.value.slug.trim() ||
      editingTemplate.value.name.toLowerCase().replace(/\s+/g, '-')
    const next = adminService.upsertTemplate(editingTemplate.value)
    editingTemplate.value = null
    emit('updated', next, 'Metadata template berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan template.')
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- KATEGORI UNDANGAN -->
    <div v-if="section === 'categories'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Kategori Undangan</h2>
          <p class="text-xs text-[#827A7C]">Kategori nonaktif tidak tampil di katalog publik maupun form pemesanan.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewCategory">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Kategori</span>
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[540px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Urutan</th>
              <th class="py-2.5 pr-3">Nama Kategori</th>
              <th class="py-2.5 pr-3">Slug</th>
              <th class="py-2.5 pr-3">Status</th>
              <th class="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.categories.length === 0">
              <td colspan="5" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data kategori undangan.
              </td>
            </tr>
            <tr v-for="cat in state.categories" :key="cat.id">
              <td class="py-3 pr-3 font-semibold">#{{ cat.sort_order }}</td>
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ cat.name }}</td>
              <td class="py-3 pr-3 text-[#827A7C]">{{ cat.slug }}</td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="cat.is_active ? 'bg-[#399B79]/15 text-[#399B79]' : 'bg-[#827A7C]/15 text-[#827A7C]'">
                  {{ cat.is_active ? 'Aktif' : 'Nonaktif' }}
                </span>
              </td>
              <td class="py-3 text-right space-x-1">
                <button type="button" class="p-2 rounded-lg hover:bg-[#FFF9F2] text-[#322633] cursor-pointer" @click="editingCategory = cloneItem(cat)">
                  <Edit3 class="w-4 h-4" />
                </button>
                <button type="button" class="p-2 rounded-lg hover:bg-[#D96C75]/10 text-[#D96C75] cursor-pointer" @click="removeCategory(cat.id)">
                  <Trash2 class="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- TEMPLATE UNDANGAN -->
    <div v-else-if="section === 'templates'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Registry Template Undangan</h2>
          <p class="text-xs text-[#827A7C]">Kelola metadata, status publikasi, dan preview template frontend terdaftar.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewTemplate">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Metadata</span>
        </button>
      </div>

      <div
        v-if="state.templates.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada metadata template undangan.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article v-for="tpl in state.templates" :key="tpl.id" class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-5 flex flex-col justify-between space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[10px] font-bold uppercase">
              <span class="text-[#E98EAD]">{{ tpl.category }} • {{ tpl.tier }}</span>
              <span :class="tpl.status === 'published' ? 'text-[#399B79]' : 'text-[#827A7C]'">{{ tpl.status }}</span>
            </div>
            <h3 class="font-serif text-lg font-bold text-[#322633]">{{ tpl.name }}</h3>
            <p class="text-xs text-[#827A7C]">{{ tpl.description }}</p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-[#EEE5E1]">
            <router-link :to="tpl.preview_url" class="inline-flex items-center gap-1 text-xs font-semibold text-[#322633] hover:text-[#E98EAD]">
              <span>Preview</span><ExternalLink class="w-3.5 h-3.5" />
            </router-link>
            <button type="button" class="text-xs font-semibold text-[#322633] hover:text-[#E98EAD] cursor-pointer" @click="editingTemplate = cloneItem(tpl)">
              Edit Metadata
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- DATA UNDANGAN PELANGGAN -->
    <div v-else-if="section === 'invitations'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div>
        <h2 class="font-serif text-xl font-bold text-[#322633]">Data Undangan Pelanggan</h2>
        <p class="text-xs text-[#827A7C]">Daftar undangan aktif yang dibuat oleh pelanggan SVARA BAHAGIA.</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[620px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Invitation ID</th>
              <th class="py-2.5 pr-3">Pemilik</th>
              <th class="py-2.5 pr-3">Kategori &amp; Template</th>
              <th class="py-2.5 pr-3">Masa Aktif</th>
              <th class="py-2.5 pr-3">Status</th>
              <th class="py-2.5 text-right">URL</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.customerInvitations.length === 0">
              <td colspan="6" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data undangan pelanggan.
              </td>
            </tr>
            <tr v-for="inv in state.customerInvitations" :key="inv.id">
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ inv.id }}</td>
              <td class="py-3 pr-3">{{ inv.owner_name }}</td>
              <td class="py-3 pr-3 text-[#827A7C]">{{ inv.category }} • {{ inv.template_name }}</td>
              <td class="py-3 pr-3 text-xs text-[#827A7C]">{{ inv.created_at }} – {{ inv.expires_at }}</td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#399B79]/15 text-[#399B79]">
                  {{ inv.status }}
                </span>
              </td>
              <td class="py-3 text-right">
                <router-link :to="inv.url" class="inline-flex items-center gap-1 text-xs font-semibold text-[#322633] hover:text-[#E98EAD]">
                  <span>Buka</span><ExternalLink class="w-3.5 h-3.5" />
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODALS -->
    <Teleport to="body">
      <div v-if="editingCategory" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingCategory = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Kategori Undangan</h3>
          <input v-model="editingCategory.name" type="text" placeholder="Nama Kategori" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <textarea v-model="editingCategory.description" rows="2" placeholder="Deskripsi" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between">
            <label class="inline-flex items-center gap-2 text-xs font-semibold">
              <input v-model="editingCategory.is_active" type="checkbox" class="accent-[#322633]" /> Aktif
            </label>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingCategory = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveCategory">Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="editingTemplate" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingTemplate = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Metadata Template Undangan</h3>
          <input v-model="editingTemplate.name" type="text" placeholder="Nama Template" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="grid grid-cols-2 gap-3">
            <input v-model="editingTemplate.category" type="text" placeholder="Kategori" class="rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            <StudioSelect
              v-model="editingTemplate.tier"
              :options="[
                { value: 'free', label: 'Free' },
                { value: 'premium', label: 'Premium' },
              ]"
            />
          </div>
          <input v-model="editingTemplate.preview_url" type="text" placeholder="Preview URL" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between gap-3">
            <div class="w-40">
              <StudioSelect
                v-model="editingTemplate.status"
                :options="[
                  { value: 'published', label: 'Published' },
                  { value: 'draft', label: 'Draft' },
                ]"
              />
            </div>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingTemplate = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveTemplate">Simpan</button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
