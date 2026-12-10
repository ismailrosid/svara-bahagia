<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  Camera,
  ExternalLink,
  Plus,
  Search,
  Trash2,
  Globe,
  Archive,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-vue-next'
import { templateStudioService } from '@/services/templateStudio.service'
import TemplateStudioWorkspace from './TemplateStudioWorkspace.vue'
import StudioSelect from './StudioSelect.vue'
import type {
  TemplateFormPayload,
  TemplateRegistryItem,
  TemplateStudioItem,
} from '@/types/templateStudio'

const emit = defineEmits<{
  toast: [type: 'success' | 'error', message: string]
}>()

const categories = ['Wedding', 'Engagement', 'Birthday', 'Khitanan', 'Aqiqah', 'Anniversary', 'Special Events']

const filterCategoryOptions = computed(() => [
  { value: 'all', label: 'Semua Kategori' },
  ...categories.map((c) => ({ value: c, label: c })),
])
const filterStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
  { value: 'archived', label: 'Archived' },
]
const filterTypeOptions = [
  { value: 'all', label: 'Semua Tipe' },
  { value: 'free', label: 'Free' },
  { value: 'premium', label: 'Premium' },
]
const categoryFormOptions = categories.map((c) => ({ value: c, label: c }))
const typeFormOptions = [
  { value: 'free', label: 'Free' },
  { value: 'premium', label: 'Premium' },
]
const registryFormOptions = computed(() =>
  registry.value
    .filter((r) => !usedRegistryKeys.value.includes(r.key))
    .map((r) => ({ value: r.key, label: `${r.label} — ${r.category}` }))
)

function formatRegistryLabel(key: string | null | undefined): string {
  if (!key) return 'Belum dipilih'
  const found = registry.value.find((r) => r.key === key)
  if (found) return found.label
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const loading = ref(true)
const loadingRegistry = ref(false)
const openingStudio = ref(false)
const items = ref<TemplateStudioItem[]>([])
const registry = ref<TemplateRegistryItem[]>([])
const usedRegistryKeys = ref<string[]>([])
const meta = ref({ current_page: 1, last_page: 1, per_page: 12, total: 0 })

// Filters
const search = ref('')
const filterCategory = ref('all')
const filterStatus = ref('all')
const filterType = ref('all')
const sortBy = ref('sort_order')

// Active Studio Workspace
const activeTemplate = ref<TemplateStudioItem | null>(null)

// Create Modal
const showCreateModal = ref(false)
const creating = ref(false)
const defaultCreateForm = (): TemplateFormPayload => ({
  name: '',
  slug: '',
  category: 'Wedding',
  registry_key: registryFormOptions.value[0]?.value || '',
  description: '',
  template_type: 'free',
  price: 0,
  badge: 'Free',
  is_featured: false,
  sort_order: 1,
  status: 'draft',
})

const createForm = ref<TemplateFormPayload>(defaultCreateForm())

function openCreateModal() {
  createForm.value = defaultCreateForm()
  showCreateModal.value = true
}

function closeCreateModal() {
  showCreateModal.value = false
  createForm.value = defaultCreateForm()
}

async function loadData(page = 1) {
  loading.value = true
  if (registry.value.length === 0) loadingRegistry.value = true
  try {
    const [listRes, regRes] = await Promise.all([
      templateStudioService.listTemplates({
        search: search.value,
        category: filterCategory.value,
        status: filterStatus.value,
        template_type: filterType.value,
        sort_by: sortBy.value,
        page,
        per_page: 9,
      }),
      templateStudioService.getRegistryWithUsed(),
    ])
    items.value = listRes.items
    meta.value = listRes.meta
    registry.value = regRes.items
    usedRegistryKeys.value = regRes.usedKeys
  } catch (err) {
    emit('toast', 'error', err instanceof Error ? err.message : 'Gagal memuat daftar Template Studio.')
  } finally {
    loading.value = false
    loadingRegistry.value = false
  }
}

onMounted(() => {
  loadData(1)
})

async function openStudio(item: TemplateStudioItem) {
  openingStudio.value = true
  try {
    activeTemplate.value = await templateStudioService.getTemplate(item.id)
  } catch (err) {
    emit('toast', 'error', err instanceof Error ? err.message : 'Gagal membuka Template Studio.')
  } finally {
    openingStudio.value = false
  }
}

async function handleCreate() {
  if (!createForm.value.name.trim()) return
  creating.value = true
  try {
    const created = await templateStudioService.createTemplate(createForm.value)
    showCreateModal.value = false
    createForm.value.name = ''
    createForm.value.slug = ''
    createForm.value.description = ''
    emit('toast', 'success', 'Template baru berhasil dibuat. Silakan ambil screenshot di Studio.')
    await loadData(1)
    activeTemplate.value = await templateStudioService.getTemplate(created.id)
  } catch (err) {
    emit('toast', 'error', err instanceof Error ? err.message : 'Gagal membuat template.')
  } finally {
    creating.value = false
  }
}

async function quickPublish(item: TemplateStudioItem) {
  try {
    if (item.status === 'published') {
      await templateStudioService.archiveTemplate(item.id)
      emit('toast', 'success', `Template ${item.name} diarsipkan.`)
    } else {
      await templateStudioService.publishTemplate(item.id)
      emit('toast', 'success', `Template ${item.name} dipublikasikan.`)
    }
    await loadData(meta.value.current_page)
  } catch (err) {
    emit('toast', 'error', err instanceof Error ? err.message : 'Gagal memperbarui status.')
  }
}

async function handleDelete(item: TemplateStudioItem) {
  try {
    await templateStudioService.deleteTemplate(item.id)
    emit('toast', 'success', `Template ${item.name} berhasil dihapus.`)
    await loadData(meta.value.current_page)
  } catch (err) {
    emit('toast', 'error', err instanceof Error ? err.message : 'Gagal menghapus template.')
  }
}

async function handleWorkspaceUpdated(updated: TemplateStudioItem, message: string) {
  activeTemplate.value = updated
  emit('toast', 'success', message)
  await loadData(meta.value.current_page)
}
</script>

<template>
  <div>
    <!-- WORKSPACE VIEW -->
    <TemplateStudioWorkspace
      v-if="activeTemplate"
      :template="activeTemplate"
      :registry="registry"
      :categories="categories"
      @back="activeTemplate = null; loadData(meta.current_page)"
      @updated="handleWorkspaceUpdated"
      @error="(msg) => emit('toast', 'error', msg)"
    />

    <!-- LIST VIEW -->
    <div v-else class="space-y-6">
      <div class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="font-serif text-2xl font-bold text-[#322633]">Template Studio</h2>
            <p class="text-xs text-[#827A7C]">
              Kelola metadata, ambil screenshot otomatis via Playwright, edit mockup, dan publikasikan ke halaman Koleksi.
            </p>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] cursor-pointer"
            @click="openCreateModal"
          >
            <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Buat Template Baru</span>
          </button>
        </div>

        <!-- Filters -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
          <div class="relative lg:col-span-2">
            <Search class="w-4 h-4 text-[#827A7C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="search"
              type="text"
              placeholder="Cari nama atau slug template..."
              class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] pl-9 pr-3 py-2.5"
              @keyup.enter="loadData(1)"
            />
          </div>
          <StudioSelect v-model="filterCategory" :options="filterCategoryOptions" @update:model-value="loadData(1)" />
          <StudioSelect v-model="filterStatus" :options="filterStatusOptions" @update:model-value="loadData(1)" />
          <StudioSelect v-model="filterType" :options="filterTypeOptions" @update:model-value="loadData(1)" />
        </div>

        <!-- Loading State -->
        <div
          v-if="loading || openingStudio"
          class="rounded-2xl border border-[#EEE5E1] bg-[#FFF9F2] p-14 flex flex-col items-center justify-center gap-3 text-center"
        >
          <Loader2 class="w-8 h-8 animate-spin text-[#E98EAD]" />
          <p class="font-serif text-base font-bold text-[#322633]">
            {{ openingStudio ? 'Membuka Template Studio...' : 'Memuat Daftar Template...' }}
          </p>
        </div>

        <!-- Empty State -->
        <div
          v-else-if="items.length === 0"
          class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-12 text-center space-y-2"
        >
          <p class="font-serif text-lg font-bold text-[#322633]">Belum Ada Template</p>
          <p class="text-xs text-[#827A7C]">Klik "Buat Template Baru" atau ubah filter pencarian Anda.</p>
        </div>

        <!-- Cards Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <article
            v-for="item in items"
            :key="item.id"
            class="rounded-2xl border border-[#EEE5E1] bg-[#FFF9F2]/40 p-4 flex flex-col justify-between gap-4 hover:border-[#E98EAD] transition-colors"
          >
            <div class="space-y-3">
              <div class="aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#EEE5E1] flex items-center justify-center relative">
                <img
                  v-if="item.catalogue_thumbnail_url"
                  :src="item.catalogue_thumbnail_url"
                  :alt="item.name"
                  class="w-full h-full object-contain"
                />
                <div v-else class="text-center p-4 space-y-1">
                  <Camera class="w-7 h-7 text-[#827A7C]/50 mx-auto" />
                  <p class="text-[11px] text-[#827A7C]">Belum ada thumbnail</p>
                </div>

                <span
                  class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase"
                  :class="
                    item.status === 'published'
                      ? 'bg-[#399B79] text-white'
                      : item.status === 'archived'
                      ? 'bg-[#827A7C] text-white'
                      : 'bg-[#D9A441] text-white'
                  "
                >
                  {{ item.status }}
                </span>

                <span
                  v-if="item.is_featured"
                  class="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#322633] text-[#FFE082] text-[10px] font-bold"
                >
                  <Sparkles class="w-2.5 h-2.5" /> Featured
                </span>
              </div>

              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#E98EAD]">{{ item.category }}</span>
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#EEE5E1] text-[#322633] uppercase">
                    {{ item.template_type }}
                  </span>
                </div>
                <h3 class="font-serif text-lg font-bold text-[#322633] mt-0.5">{{ item.name }}</h3>
                <p class="text-[11px] text-[#827A7C] truncate">/{{ item.slug }} • {{ formatRegistryLabel(item.registry_key) }}</p>
              </div>
            </div>

            <div class="flex items-center gap-1.5 pt-2 border-t border-[#EEE5E1]">
              <button
                type="button"
                class="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#322633] text-white text-xs font-semibold hover:bg-[#292329] cursor-pointer"
                @click="openStudio(item)"
              >
                <Camera class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Buka Studio</span>
              </button>
              <a
                :href="`/template-preview/${item.slug}?registry=${encodeURIComponent(item.registry_key || item.slug)}`"
                target="_blank"
                rel="noopener noreferrer"
                class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#322633] hover:border-[#E98EAD]"
                title="Preview"
              >
                <ExternalLink class="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#322633] hover:border-[#E98EAD] cursor-pointer"
                :title="item.status === 'published' ? 'Archive' : 'Publish'"
                @click="quickPublish(item)"
              >
                <Archive v-if="item.status === 'published'" class="w-3.5 h-3.5 text-[#D9A441]" />
                <Globe v-else class="w-3.5 h-3.5 text-[#399B79]" />
              </button>
              <button
                type="button"
                class="p-2 rounded-xl bg-white border border-[#EEE5E1] text-[#D96C75] hover:bg-[#D96C75]/10 cursor-pointer"
                title="Hapus"
                @click="handleDelete(item)"
              >
                <Trash2 class="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>

        <!-- Pagination -->
        <div v-if="meta.last_page > 1" class="flex items-center justify-between pt-3 border-t border-[#EEE5E1] text-xs">
          <span class="text-[#827A7C]">Halaman {{ meta.current_page }} dari {{ meta.last_page }} ({{ meta.total }} template)</span>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              :disabled="meta.current_page <= 1"
              class="p-2 rounded-lg border border-[#EEE5E1] disabled:opacity-40 cursor-pointer"
              @click="loadData(meta.current_page - 1)"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            <button
              type="button"
              :disabled="meta.current_page >= meta.last_page"
              class="p-2 rounded-lg border border-[#EEE5E1] disabled:opacity-40 cursor-pointer"
              @click="loadData(meta.current_page + 1)"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- CREATE TEMPLATE MODAL -->
    <Teleport to="body">
      <div
        v-if="showCreateModal"
        class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4"
        @click.self="closeCreateModal"
      >
        <div class="w-full max-w-lg rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Buat Metadata Template Baru</h3>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="sm:col-span-2">
              <label class="block font-semibold mb-1">Nama Template</label>
              <input v-model="createForm.name" type="text" placeholder="mis. Blossom Vows" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Kategori</label>
              <StudioSelect v-model="createForm.category" :options="categoryFormOptions" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Desain Template</label>
              <StudioSelect
                v-model="createForm.registry_key"
                :options="registryFormOptions"
                :loading="loadingRegistry"
              />
            </div>
            <div>
              <label class="block font-semibold mb-1">Tipe</label>
              <StudioSelect v-model="createForm.template_type" :options="typeFormOptions" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Badge</label>
              <input v-model="createForm.badge" type="text" placeholder="Free / Premium / Studio" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-semibold mb-1">Deskripsi</label>
              <textarea v-model="createForm.description" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="closeCreateModal">
              Batal
            </button>
            <button
              type="button"
              :disabled="creating"
              class="px-5 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer"
              @click="handleCreate"
            >
              {{ creating ? 'Menyimpan...' : 'Buat & Buka Studio' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
