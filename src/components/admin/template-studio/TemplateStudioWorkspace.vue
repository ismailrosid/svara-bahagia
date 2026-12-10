<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { domToCanvas } from 'modern-screenshot'
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Save,
  Settings2,
  Sparkles,
  Trash2,
  Upload,
  Archive,
  Globe,
  AlertCircle,
} from 'lucide-vue-next'
import { templateStudioService } from '@/services/templateStudio.service'
import StudioSelect from './StudioSelect.vue'
import type {
  ScreenshotJob,
  ScreenshotMode,
  ScreenshotViewport,
  TemplateAsset,
  TemplateAssetType,
  TemplateFormPayload,
  TemplateRegistryItem,
  TemplateStudioItem,
} from '@/types/templateStudio'

const props = defineProps<{
  template: TemplateStudioItem
  registry: TemplateRegistryItem[]
  categories: string[]
}>()

const emit = defineEmits<{
  back: []
  updated: [tpl: TemplateStudioItem, message: string]
  error: [message: string]
}>()

const localTpl = ref<TemplateStudioItem>(JSON.parse(JSON.stringify(props.template)))
const rightTab = ref<'assets' | 'metadata'>('assets')

// Screenshot controls
const previewIframeRef = ref<HTMLIFrameElement | null>(null)
const iframeLoading = ref(true)
const viewport = ref<ScreenshotViewport>('mobile')
const screenshotMode = ref<ScreenshotMode>('viewport')
const openCover = ref(false)
const currentScrollY = ref(0)
const isCapturing = ref(false)
const activeJob = ref<ScreenshotJob | null>(null)
let pollTimer: number | null = null

// Editor state
const selectedSourceAsset = ref<TemplateAsset | null>(null)
const isSavingAsset = ref(false)
const isSavingMeta = ref(false)

// Metadata form
const form = ref<TemplateFormPayload>({
  name: props.template.name,
  slug: props.template.slug,
  category: props.template.category,
  registry_key: props.template.registry_key || 'mulyo',
  description: props.template.description || '',
  template_type: props.template.template_type || 'free',
  price: props.template.price || 0,
  badge: props.template.badge || 'Free',
  is_featured: props.template.is_featured,
  sort_order: props.template.sort_order || 1,
  status: props.template.status,
})

watch(
  () => props.template,
  (val) => {
    localTpl.value = JSON.parse(JSON.stringify(val))
    form.value = {
      name: val.name,
      slug: val.slug,
      category: val.category,
      registry_key: val.registry_key || 'mulyo',
      description: val.description || '',
      template_type: val.template_type || 'free',
      price: val.price || 0,
      badge: val.badge || 'Free',
      is_featured: val.is_featured,
      sort_order: val.sort_order || 1,
      status: val.status,
    }
    if (!selectedSourceAsset.value && val.assets.length > 0) {
      selectedSourceAsset.value =
        val.assets.find((a) => a.asset_type === 'original_screenshot') || val.assets[0]
    }
  },
  { immediate: true }
)

const registryDisplayLabel = computed(() => {
  const found = props.registry.find((r) => r.key === form.value.registry_key)
  if (found) return found.label
  return (form.value.registry_key || '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
})

const categoryOptions = computed(() => props.categories.map((c) => ({ value: c, label: c })))
const registryOptions = computed(() =>
  props.registry.map((r) => ({ value: r.key, label: `${r.label} — ${r.category}` }))
)
const typeOptions = [
  { value: 'free', label: 'Free' },
  { value: 'premium', label: 'Premium' },
]

function formatAssetType(t: string): string {
  return t.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const previewIframeUrl = computed(
  () => `/template-preview/${localTpl.value.slug}?registry=${encodeURIComponent(form.value.registry_key)}&embed=1`
)

const EMULATOR_WIDTH = 390
const EMULATOR_HEIGHT = 760
const EMULATOR_SCALE = 0.55

const emulatorBoxStyle = {
  width: `${Math.round(EMULATOR_WIDTH * EMULATOR_SCALE)}px`,
  height: `${Math.round(EMULATOR_HEIGHT * EMULATOR_SCALE)}px`,
}
const emulatorIframeStyle = {
  width: `${EMULATOR_WIDTH}px`,
  height: `${EMULATOR_HEIGHT}px`,
  transform: `scale(${EMULATOR_SCALE})`,
  transformOrigin: 'top left',
}

function stopPolling() {
  if (pollTimer !== null) {
    window.clearInterval(pollTimer)
    pollTimer = null
  }
}

function readEmulatorState() {
  let scrollY = 0
  let coverAlreadyOpened = openCover.value
  try {
    const win = previewIframeRef.value?.contentWindow
    if (win) {
      scrollY = Math.round(win.scrollY || 0)
      currentScrollY.value = scrollY
      // Detect if user already clicked "Buka Undangan" / "Open" inside emulator
      const docText = win.document?.body?.innerText || ''
      const hasOpenBtn = Array.from(win.document?.querySelectorAll('button, a') || []).some((el) =>
        /Buka Undangan|Open Invitation|Open Our Story|Enter Our/i.test(el.textContent || '')
      )
      if (!hasOpenBtn && docText.length > 200) {
        coverAlreadyOpened = true
      }
    }
  } catch {
    // ignore cross-origin fallback
  }
  return { scrollY, coverAlreadyOpened }
}

function attachIframeScrollListener() {
  iframeLoading.value = false
  try {
    const win = previewIframeRef.value?.contentWindow
    if (!win) return
    win.addEventListener('scroll', () => {
      currentScrollY.value = Math.round(win.scrollY || 0)
    })
  } catch {
    // ignore
  }
}

async function captureEmulatorInBrowser(): Promise<File> {
  const iframe = previewIframeRef.value
  const win = iframe?.contentWindow
  const doc = win?.document
  const target = doc?.documentElement || doc?.body
  if (!win || !doc || !target) {
    throw new Error('Emulator belum siap untuk di-capture.')
  }

  if (doc.fonts?.ready) {
    await doc.fonts.ready
  }

  const scrollY = Math.max(0, Math.round(win.scrollY || 0))
  const scale = 2
  const captureHeight = Math.max(EMULATOR_HEIGHT, scrollY + EMULATOR_HEIGHT)

  const fullCanvas = await domToCanvas(doc.body || target, {
    width: EMULATOR_WIDTH,
    height: captureHeight,
    scale,
    backgroundColor: '#FFF9F2',
    font: {
      preferredFormat: 'woff2',
    },
    features: {
      copyScrollbar: false,
      restoreScrollPosition: true,
    },
    fetch: {
      requestInit: { mode: 'cors' },
    },
  })

  const outCanvas = document.createElement('canvas')
  outCanvas.width = EMULATOR_WIDTH * scale
  outCanvas.height = EMULATOR_HEIGHT * scale
  const ctx = outCanvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas 2D context tidak tersedia.')
  }

  ctx.drawImage(
    fullCanvas,
    0,
    scrollY * scale,
    EMULATOR_WIDTH * scale,
    EMULATOR_HEIGHT * scale,
    0,
    0,
    EMULATOR_WIDTH * scale,
    EMULATOR_HEIGHT * scale
  )

  const blob = await new Promise<Blob | null>((resolve) =>
    outCanvas.toBlob((b) => resolve(b), 'image/webp', 0.92)
  )
  if (!blob) {
    throw new Error('Gagal mengonversi hasil capture ke gambar.')
  }

  return new File([blob], `${localTpl.value.slug || 'template'}-capture.webp`, {
    type: 'image/webp',
  })
}

async function startScreenshotCapture() {
  isCapturing.value = true
  activeJob.value = null
  stopPolling()

  try {
    const isFirstAsset = localTpl.value.assets.length === 0
    const capturedFile = await captureEmulatorInBrowser()
    const uploadedAsset = await templateStudioService.uploadAsset(
      localTpl.value.id,
      capturedFile,
      'original_screenshot',
      viewport.value,
      isFirstAsset
    )
    const refreshed = await templateStudioService.getTemplate(localTpl.value.id)
    localTpl.value = refreshed
    selectedSourceAsset.value =
      refreshed.assets.find((a) => a.id === uploadedAsset.id) ||
      refreshed.assets.find((a) => a.asset_type === 'original_screenshot') ||
      refreshed.assets[0] ||
      null
    rightTab.value = 'assets'
    isCapturing.value = false
    emit('updated', refreshed, 'Screenshot berhasil diambil dari emulator!')
    return
  } catch (browserErr) {
    // Fallback to server-side Playwright if browser capture fails (e.g. local dev)
    console.warn('[TemplateStudio] Browser capture fallback:', browserErr)
  }

  const { scrollY, coverAlreadyOpened } = readEmulatorState()

  try {
    const job = await templateStudioService.captureScreenshot(localTpl.value.id, {
      viewport: viewport.value,
      screenshot_mode: screenshotMode.value,
      scroll_y: scrollY,
      open_cover: coverAlreadyOpened,
    })
    activeJob.value = job

    pollTimer = window.setInterval(async () => {
      try {
        const latest = await templateStudioService.getScreenshotJob(job.id)
        activeJob.value = latest
        if (latest.status === 'completed') {
          stopPolling()
          isCapturing.value = false
          const refreshed = await templateStudioService.getTemplate(localTpl.value.id)
          localTpl.value = refreshed
          if (latest.result_asset) {
            selectedSourceAsset.value = latest.result_asset
          } else if (refreshed.assets.length > 0) {
            selectedSourceAsset.value = refreshed.assets[0]
          }
          rightTab.value = 'assets'
          emit('updated', refreshed, 'Screenshot berhasil diambil dari emulator!')
        } else if (latest.status === 'failed') {
          stopPolling()
          isCapturing.value = false
          emit('error', latest.error_message || 'Gagal mengambil screenshot.')
        }
      } catch (err) {
        stopPolling()
        isCapturing.value = false
        emit('error', err instanceof Error ? err.message : 'Gagal memeriksa status screenshot.')
      }
    }, 1500)
  } catch (err) {
    isCapturing.value = false
    emit('error', err instanceof Error ? err.message : 'Gagal memulai proses screenshot.')
  }
}

async function handleManualUpload(e: Event, assetType: TemplateAssetType) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  input.value = ''

  isSavingAsset.value = true
  try {
    await templateStudioService.uploadAsset(localTpl.value.id, file, assetType, viewport.value, true)
    const refreshed = await templateStudioService.getTemplate(localTpl.value.id)
    localTpl.value = refreshed
    emit('updated', refreshed, 'Asset berhasil diunggah.')
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'Gagal mengunggah file.')
  } finally {
    isSavingAsset.value = false
  }
}

async function setAsPrimary(assetId: number) {
  try {
    const refreshed = await templateStudioService.setPrimaryAsset(localTpl.value.id, assetId)
    localTpl.value = refreshed
    emit('updated', refreshed, 'Thumbnail utama katalog berhasil diperbarui.')
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'Gagal mengubah thumbnail utama.')
  }
}

async function removeAsset(assetId: number) {
  try {
    await templateStudioService.deleteAsset(localTpl.value.id, assetId)
    const refreshed = await templateStudioService.getTemplate(localTpl.value.id)
    localTpl.value = refreshed
    if (selectedSourceAsset.value?.id === assetId) {
      selectedSourceAsset.value = refreshed.assets[0] || null
    }
    emit('updated', refreshed, 'Asset berhasil dihapus.')
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'Gagal menghapus asset.')
  }
}

async function saveMetadata() {
  isSavingMeta.value = true
  try {
    const updated = await templateStudioService.updateTemplate(localTpl.value.id, form.value)
    localTpl.value = updated
    emit('updated', updated, 'Metadata template berhasil disimpan.')
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'Gagal menyimpan metadata.')
  } finally {
    isSavingMeta.value = false
  }
}

async function togglePublish() {
  try {
    const updated =
      localTpl.value.status === 'published'
        ? await templateStudioService.archiveTemplate(localTpl.value.id)
        : await templateStudioService.publishTemplate(localTpl.value.id)
    localTpl.value = updated
    form.value.status = updated.status
    emit(
      'updated',
      updated,
      updated.status === 'published'
        ? 'Template berhasil dipublikasikan ke halaman Koleksi.'
        : 'Template berhasil diarsipkan.'
    )
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'Gagal mengubah status publikasi.')
  }
}

onBeforeUnmount(() => {
  stopPolling()
})
</script>

<template>
  <div class="space-y-6">
    <!-- HEADER -->
    <div class="rounded-2xl bg-white border border-[#EEE5E1] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="p-2.5 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] text-[#322633] hover:border-[#E98EAD] cursor-pointer"
          @click="emit('back')"
        >
          <ArrowLeft class="w-4 h-4" />
        </button>
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#827A7C]">
            Template Studio / {{ localTpl.category }}
          </p>
          <div class="flex items-center gap-2.5 flex-wrap">
            <h2 class="font-serif text-2xl font-bold text-[#322633]">{{ localTpl.name }}</h2>
            <span
              class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize"
              :class="
                localTpl.status === 'published'
                  ? 'bg-[#399B79]/15 text-[#399B79]'
                  : localTpl.status === 'archived'
                  ? 'bg-[#827A7C]/15 text-[#827A7C]'
                  : 'bg-[#D9A441]/15 text-[#D9A441]'
              "
            >
              {{ localTpl.status }}
            </span>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <a
          :href="previewIframeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD]"
        >
          <ExternalLink class="w-3.5 h-3.5" /><span>Buka Preview</span>
        </a>
        <button
          type="button"
          :disabled="isSavingMeta"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] cursor-pointer"
          @click="saveMetadata"
        >
          <Save class="w-3.5 h-3.5" /><span>Simpan Metadata</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] cursor-pointer"
          @click="togglePublish"
        >
          <Globe v-if="localTpl.status !== 'published'" class="w-3.5 h-3.5 text-[#E98EAD]" />
          <Archive v-else class="w-3.5 h-3.5 text-[#D9A441]" />
          <span>{{ localTpl.status === 'published' ? 'Archive' : 'Publish ke Koleksi' }}</span>
        </button>
      </div>
    </div>

    <!-- MAIN WORKSPACE GRID -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <!-- LEFT AREA: Live Preview + Playwright Screenshot Controls -->
      <div class="xl:col-span-5 rounded-2xl bg-white border border-[#EEE5E1] p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-serif text-lg font-bold text-[#322633]">Preview &amp; Screenshot</h3>
          <span class="px-3 py-1 rounded-full bg-[#FFF9F2] border border-[#EEE5E1] text-[11px] font-semibold text-[#322633] whitespace-nowrap">
            {{ registryDisplayLabel }}
          </span>
        </div>

        <!-- Live Interactive Emulator (Matched to Frontpage PhoneMockup Size) -->
        <div class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-4 flex flex-col items-center gap-2.5 overflow-hidden">
          <div class="px-3 py-1 rounded-full bg-[#322633] text-[#FFF9F2] text-[11px] font-semibold shadow-xs">
            Preview Mode
          </div>
          <div class="relative rounded-[28px] p-2 bg-[#392B38] shadow-studio">
            <!-- Speaker Notch -->
            <div
              class="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#392B38] rounded-full z-20 flex items-center justify-center pointer-events-none"
            >
              <span class="w-6 h-1 rounded-full bg-white/20" />
            </div>

            <div class="relative overflow-hidden rounded-[22px] bg-[#FFF8F0]" :style="emulatorBoxStyle">
              <div
                v-if="iframeLoading"
                class="absolute inset-0 bg-[#FFF9F2] z-10 flex flex-col items-center justify-center gap-2 text-center p-4"
              >
                <Loader2 class="w-6 h-6 animate-spin text-[#E98EAD]" />
                <p class="text-[11px] font-semibold text-[#322633]">Memuat Emulator...</p>
              </div>
              <iframe
                ref="previewIframeRef"
                :src="previewIframeUrl"
                title="Live Template Emulator"
                class="border-0 block"
                :style="emulatorIframeStyle"
                @load="attachIframeScrollListener"
              />
            </div>
          </div>
          <p class="text-[11px] text-[#827A7C] text-center">
            Scroll atau klik <strong>Buka Undangan</strong> di emulator untuk menentukan tampilan yang akan dipotret.
          </p>
        </div>

        <!-- Capture Button (Below Emulator) -->
        <button
          type="button"
          :disabled="isCapturing"
          class="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] disabled:opacity-60 cursor-pointer transition-colors"
          @click="startScreenshotCapture"
        >
          <Loader2 v-if="isCapturing" class="w-4 h-4 animate-spin text-[#E98EAD]" />
          <Camera v-else class="w-4 h-4 text-[#E98EAD]" />
          <span>{{ isCapturing ? 'Sedang Memotret Emulator...' : 'Ambil Screenshot Sesuai Emulator' }}</span>
        </button>

        <!-- Job Status Banner -->
        <div
          v-if="activeJob"
          class="rounded-xl p-3 text-xs flex items-start gap-2.5 border"
          :class="
            activeJob.status === 'completed'
              ? 'bg-[#399B79]/10 border-[#399B79]/30 text-[#399B79]'
              : activeJob.status === 'failed'
              ? 'bg-[#D96C75]/10 border-[#D96C75]/30 text-[#D96C75]'
              : 'bg-[#D9A441]/10 border-[#D9A441]/30 text-[#322633]'
          "
        >
          <CheckCircle2 v-if="activeJob.status === 'completed'" class="w-4 h-4 shrink-0 mt-0.5" />
          <AlertCircle v-else-if="activeJob.status === 'failed'" class="w-4 h-4 shrink-0 mt-0.5" />
          <Loader2 v-else class="w-4 h-4 shrink-0 mt-0.5 animate-spin" />
          <div>
            <p class="font-bold capitalize">Status Job #{{ activeJob.id }}: {{ activeJob.status }}</p>
            <p v-if="activeJob.error_message" class="text-[11px] mt-0.5">{{ activeJob.error_message }}</p>
            <p v-else-if="activeJob.status === 'completed'" class="text-[11px] mt-0.5">
              Screenshot berhasil diambil dan tersimpan di Galeri Asset.
            </p>
          </div>
        </div>
      </div>

      <!-- RIGHT AREA: Asset Gallery, Metadata -->
      <div class="xl:col-span-7 rounded-2xl bg-white border border-[#EEE5E1] p-5 sm:p-6 space-y-5">
        <!-- Tabs -->
        <div class="flex flex-wrap items-center gap-2 border-b border-[#EEE5E1] pb-3">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            :class="rightTab === 'assets' ? 'bg-[#322633] text-white' : 'bg-[#FFF9F2] text-[#322633]'"
            @click="rightTab = 'assets'"
          >
            <Layers class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Galeri Asset ({{ localTpl.assets.length }})</span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            :class="rightTab === 'metadata' ? 'bg-[#322633] text-white' : 'bg-[#FFF9F2] text-[#322633]'"
            @click="rightTab = 'metadata'"
          >
            <Settings2 class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Metadata &amp; Publikasi</span>
          </button>
        </div>

        <!-- TAB 1: ASSET GALLERY -->
        <div v-if="rightTab === 'assets'" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-xs text-[#827A7C]">
              Original screenshot disimpan terpisah agar bisa diedit ulang kapan saja.
            </p>
            <label class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] cursor-pointer">
              <Upload class="w-3.5 h-3.5 text-[#E98EAD]" />
              <span>Upload Manual Thumbnail</span>
              <input type="file" accept="image/webp,image/jpeg,image/png" class="hidden" @change="handleManualUpload($event, 'catalogue_thumbnail')" />
            </label>
          </div>

          <div
            v-if="localTpl.assets.length === 0"
            class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-8 text-center text-xs text-[#827A7C]"
          >
            Belum ada screenshot atau thumbnail. Klik <strong>Ambil Screenshot Otomatis</strong> di panel kiri.
          </div>

          <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="asset in localTpl.assets"
              :key="asset.id"
              class="rounded-2xl border p-3.5 space-y-3 transition-colors"
              :class="asset.is_primary ? 'border-[#399B79] bg-[#399B79]/5' : 'border-[#EEE5E1] bg-[#FFF9F2]/50'"
            >
              <div class="w-full max-w-[215px] mx-auto aspect-[390/760] rounded-2xl overflow-hidden bg-white border border-[#EEE5E1] flex items-center justify-center">
                <img :src="asset.url" :alt="asset.asset_type" class="w-full h-full object-cover object-top" />
              </div>

              <div class="space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white border border-[#EEE5E1] text-[#322633]">
                    {{ formatAssetType(asset.asset_type) }}
                  </span>
                  <span v-if="asset.is_primary" class="inline-flex items-center gap-1 text-[10px] font-bold text-[#399B79]">
                    <Sparkles class="w-3 h-3" /> Utama
                  </span>
                </div>
                <p class="text-[11px] text-[#827A7C]">
                  {{ asset.width }}×{{ asset.height }}px • {{ Math.round(asset.file_size / 1024) }} KB
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  v-if="!asset.is_primary"
                  type="button"
                  class="flex-1 py-1.5 px-2.5 rounded-lg bg-[#322633] text-white text-[11px] font-semibold cursor-pointer"
                  @click="setAsPrimary(asset.id)"
                >
                  Jadikan Utama
                </button>
                <button
                  v-if="!asset.is_primary"
                  type="button"
                  class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] text-[#D96C75] hover:bg-[#D96C75]/10 cursor-pointer"
                  @click="removeAsset(asset.id)"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: METADATA & PUBLIKASI -->
        <div v-else class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Nama Template</label>
              <input v-model="form.name" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Slug URL</label>
              <input v-model="form.slug" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Kategori</label>
              <StudioSelect v-model="form.category" :options="categoryOptions" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Desain Template</label>
              <StudioSelect v-model="form.registry_key" :options="registryOptions" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Tipe Template</label>
              <StudioSelect v-model="form.template_type" :options="typeOptions" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Harga Tambahan (IDR)</label>
              <input v-model.number="form.price" type="number" min="0" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Badge</label>
              <input v-model="form.badge" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label class="block font-semibold text-[#322633] mb-1">Urutan Tampil</label>
              <input v-model.number="form.sort_order" type="number" min="1" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-semibold text-[#322633] mb-1">Deskripsi Singkat</label>
              <textarea v-model="form.description" rows="3" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            </div>
            <div class="sm:col-span-2 flex items-center justify-between pt-2">
              <label class="inline-flex items-center gap-2 font-semibold text-[#322633]">
                <input v-model="form.is_featured" type="checkbox" class="accent-[#322633]" /> Tampilkan sebagai Featured
              </label>
              <button
                type="button"
                :disabled="isSavingMeta"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#322633] text-white font-semibold cursor-pointer"
                @click="saveMetadata"
              >
                <Save class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Perubahan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
