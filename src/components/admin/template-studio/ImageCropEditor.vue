<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import Cropper from 'cropperjs'
import {
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Smartphone,
  Save,
  Crosshair,
} from 'lucide-vue-next'
import { fetchProtectedBlobUrl } from '@/services/apiClient'
import type { DeviceFrameStyle, TemplateAsset, TemplateAssetType } from '@/types/templateStudio'

const props = defineProps<{
  sourceAsset: TemplateAsset | null
  saving?: boolean
}>()

const emit = defineEmits<{
  saveAsset: [payload: { file: File; assetType: TemplateAssetType; isPrimary: boolean }]
  cancel: []
}>()

const imgEl = ref<HTMLImageElement | null>(null)
const safeBlobUrl = ref<string>('')
const loadError = ref<string>('')
let cropper: Cropper | null = null

// Crop & Transform Controls
const aspectPreset = ref<'free' | 'mobile' | 'portrait' | 'square' | 'wide'>('mobile')
const zoomLevel = ref(1)

// Output & Device Frame Settings
const frameStyle = ref<DeviceFrameStyle>('rounded_smartphone')
const bgColor = ref('#FFF8F0')
const paddingPx = ref(36)
const addShadow = ref(true)
const outputFormat = ref<'image/webp' | 'image/jpeg'>('image/webp')
const outputQuality = ref(0.92)
const targetAssetType = ref<TemplateAssetType>('catalogue_thumbnail')
const previewCompositeUrl = ref<string>('')

const ASPECT_MAP: Record<string, number> = {
  free: NaN,
  mobile: 390 / 844,
  portrait: 3 / 4,
  square: 1,
  wide: 16 / 9,
}

function destroyCropper() {
  if (cropper) {
    cropper.destroy()
    cropper = null
  }
}

async function initEditorForAsset(asset: TemplateAsset | null) {
  destroyCropper()
  previewCompositeUrl.value = ''
  loadError.value = ''
  if (safeBlobUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(safeBlobUrl.value)
    safeBlobUrl.value = ''
  }
  if (!asset) return

  try {
    safeBlobUrl.value = await fetchProtectedBlobUrl(`/api/admin/template-assets/${asset.id}/stream`)
    await nextTick()
    if (!imgEl.value) return
    cropper = new Cropper(imgEl.value)
    await nextTick()

    const cropperCanvas = cropper.getCropperCanvas()
    if (cropperCanvas) {
      cropperCanvas.style.width = '100%'
      cropperCanvas.style.height = '100%'
    }

    const selection = cropper.getCropperSelection()
    const image = cropper.getCropperImage()
    if (selection) {
      selection.aspectRatio = ASPECT_MAP[aspectPreset.value]
      selection.movable = true
      selection.resizable = true
      selection.addEventListener('change', () => {
        renderPreview()
      })
    }
    if (image) {
      image.scalable = true
      image.rotatable = true
      image.translatable = true
      await image.$ready()
      image.$center('contain')
    }
    zoomLevel.value = 1
    await renderPreview()
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Gagal memuat gambar ke editor.'
  }
}

watch(
  () => props.sourceAsset?.id,
  () => {
    initEditorForAsset(props.sourceAsset)
  },
  { immediate: true }
)

function setAspect(preset: 'free' | 'mobile' | 'portrait' | 'square' | 'wide') {
  aspectPreset.value = preset
  const selection = cropper?.getCropperSelection()
  if (selection) {
    selection.aspectRatio = ASPECT_MAP[preset]
    renderPreview()
  }
}

function handleZoom(delta: number) {
  const image = cropper?.getCropperImage()
  if (!image) return
  image.$zoom(delta)
  zoomLevel.value = Math.max(0.3, Math.min(3, +(zoomLevel.value + delta).toFixed(2)))
  renderPreview()
}

function handleZoomSlider(val: number) {
  const image = cropper?.getCropperImage()
  if (!image) return
  const delta = val - zoomLevel.value
  zoomLevel.value = val
  image.$zoom(delta)
  renderPreview()
}

function rotate(deg: number) {
  const image = cropper?.getCropperImage()
  if (!image) return
  image.$rotate(`${deg}deg`)
  renderPreview()
}

function centerImage() {
  const image = cropper?.getCropperImage()
  if (!image) return
  image.$center('contain')
  renderPreview()
}

function resetEditor() {
  const image = cropper?.getCropperImage()
  const selection = cropper?.getCropperSelection()
  if (image) {
    image.$resetTransform()
    image.$center('contain')
  }
  if (selection) {
    selection.$reset()
  }
  zoomLevel.value = 1
  renderPreview()
}

async function buildCompositeCanvas(): Promise<HTMLCanvasElement | null> {
  const selection = cropper?.getCropperSelection()
  if (!selection) return null

  const cropped = await selection.$toCanvas({
    beforeDraw: (ctx, canvasEl) => {
      ctx.fillStyle = bgColor.value
      ctx.fillRect(0, 0, canvasEl.width, canvasEl.height)
    },
  })
  if (!cropped) return null

  if (frameStyle.value === 'none') {
    return cropped
  }

  const pad = paddingPx.value
  const bezel = frameStyle.value === 'rounded_smartphone' ? 18 : 12
  const radius = frameStyle.value === 'rounded_smartphone' ? 44 : 26
  const topNotchH = frameStyle.value === 'rounded_smartphone' ? 20 : 12

  const outW = cropped.width + (pad + bezel) * 2
  const outH = cropped.height + (pad + bezel) * 2 + topNotchH

  const canvas = document.createElement('canvas')
  canvas.width = outW
  canvas.height = outH
  const ctx = canvas.getContext('2d')
  if (!ctx) return cropped

  // Background
  ctx.fillStyle = bgColor.value
  ctx.fillRect(0, 0, outW, outH)

  const phoneX = pad
  const phoneY = pad
  const phoneW = outW - pad * 2
  const phoneH = outH - pad * 2

  // Shadow
  ctx.save()
  if (addShadow.value) {
    ctx.shadowColor = 'rgba(50, 38, 51, 0.24)'
    ctx.shadowBlur = 32
    ctx.shadowOffsetY = 16
  }

  // Phone outer body
  ctx.fillStyle = '#292329'
  roundRect(ctx, phoneX, phoneY, phoneW, phoneH, radius)
  ctx.fill()
  ctx.restore()

  // Inner screen clip
  const screenX = phoneX + bezel
  const screenY = phoneY + bezel + topNotchH
  const screenW = cropped.width
  const screenH = cropped.height
  const innerRadius = Math.max(12, radius - bezel)

  ctx.save()
  roundRect(ctx, screenX, screenY, screenW, screenH, innerRadius)
  ctx.clip()
  ctx.drawImage(cropped, screenX, screenY, screenW, screenH)
  ctx.restore()

  // Speaker / Dynamic Island pill
  const pillW = Math.min(110, phoneW * 0.28)
  const pillH = 12
  ctx.fillStyle = '#171317'
  roundRect(ctx, phoneX + (phoneW - pillW) / 2, phoneY + bezel + 2, pillW, pillH, 6)
  ctx.fill()

  return canvas
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

async function renderPreview() {
  const canvas = await buildCompositeCanvas()
  if (!canvas) return
  previewCompositeUrl.value = canvas.toDataURL(outputFormat.value, outputQuality.value)
}

watch([frameStyle, bgColor, paddingPx, addShadow, outputFormat, outputQuality], () => {
  renderPreview()
})

async function handleSave() {
  const canvas = await buildCompositeCanvas()
  if (!canvas) return

  canvas.toBlob(
    (blob) => {
      if (!blob) return
      const ext = outputFormat.value === 'image/webp' ? 'webp' : 'jpg'
      const prefix = targetAssetType.value === 'catalogue_thumbnail' ? 'catalogue' : 'edited'
      const file = new File([blob], `${prefix}-${Date.now()}.${ext}`, { type: outputFormat.value })
      emit('saveAsset', {
        file,
        assetType: targetAssetType.value,
        isPrimary: targetAssetType.value === 'catalogue_thumbnail',
      })
    },
    outputFormat.value,
    outputQuality.value
  )
}

onBeforeUnmount(() => {
  destroyCropper()
  if (safeBlobUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(safeBlobUrl.value)
  }
})
</script>

<template>
  <div class="space-y-4">
    <div
      v-if="!sourceAsset"
      class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-8 text-center text-xs text-[#827A7C]"
    >
      Ambil screenshot terlebih dahulu atau pilih asset dari Galeri untuk membuka Image Editor.
    </div>

    <div v-else-if="loadError" class="rounded-2xl bg-[#D96C75]/10 text-[#D96C75] p-4 text-xs font-medium">
      {{ loadError }}
    </div>

    <div v-else class="space-y-4">
      <!-- Cropper Area -->
      <div class="rounded-2xl bg-[#292329]/5 border border-[#EEE5E1] overflow-hidden h-[420px] w-full flex items-center justify-center">
        <img v-if="safeBlobUrl" ref="imgEl" :src="safeBlobUrl" alt="Screenshot Editor" class="w-full h-full object-contain block" />
      </div>

      <!-- Toolbar: Aspect, Zoom, Rotate, Reset -->
      <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FFF9F2] p-3 rounded-xl border border-[#EEE5E1]">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="p in [
              { id: 'free', label: 'Free' },
              { id: 'mobile', label: '9:19.5' },
              { id: 'portrait', label: '3:4' },
              { id: 'square', label: '1:1' },
              { id: 'wide', label: '16:9' },
            ]"
            :key="p.id"
            type="button"
            class="px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors"
            :class="aspectPreset === p.id ? 'bg-[#322633] text-white' : 'bg-white border border-[#EEE5E1] text-[#322633]'"
            @click="setAspect(p.id as 'free' | 'mobile' | 'portrait' | 'square' | 'wide')"
          >
            {{ p.label }}
          </button>
        </div>

        <div class="flex items-center gap-1.5">
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Zoom Out" @click="handleZoom(-0.15)">
            <ZoomOut class="w-3.5 h-3.5 text-[#322633]" />
          </button>
          <input
            type="range"
            min="0.3"
            max="2.5"
            step="0.05"
            :value="zoomLevel"
            class="w-20 accent-[#322633]"
            @input="handleZoomSlider(Number(($event.target as HTMLInputElement).value))"
          />
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Zoom In" @click="handleZoom(0.15)">
            <ZoomIn class="w-3.5 h-3.5 text-[#322633]" />
          </button>
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Putar Kiri" @click="rotate(-90)">
            <RotateCcw class="w-3.5 h-3.5 text-[#322633]" />
          </button>
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Putar Kanan" @click="rotate(90)">
            <RotateCw class="w-3.5 h-3.5 text-[#322633]" />
          </button>
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Center" @click="centerImage">
            <Crosshair class="w-3.5 h-3.5 text-[#322633]" />
          </button>
          <button type="button" class="p-1.5 rounded-lg bg-white border border-[#EEE5E1] cursor-pointer" title="Reset" @click="resetEditor">
            <RefreshCw class="w-3.5 h-3.5 text-[#322633]" />
          </button>
        </div>
      </div>

      <!-- Device Frame & Export Settings -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FFF9F2] p-4 rounded-xl border border-[#EEE5E1] text-xs">
        <div>
          <label class="block font-semibold text-[#322633] mb-1">
            <Smartphone class="w-3.5 h-3.5 inline mr-1 text-[#E98EAD]" />Device Frame
          </label>
          <select v-model="frameStyle" class="w-full rounded-lg bg-white border border-[#EEE5E1] px-3 py-2">
            <option value="rounded_smartphone">Rounded Smartphone Frame (Recommended)</option>
            <option value="smartphone">Classic Smartphone Frame</option>
            <option value="none">No Frame (Crop Only)</option>
          </select>
        </div>

        <div>
          <label class="block font-semibold text-[#322633] mb-1">Simpan Sebagai</label>
          <select v-model="targetAssetType" class="w-full rounded-lg bg-white border border-[#EEE5E1] px-3 py-2">
            <option value="catalogue_thumbnail">Catalogue Thumbnail (Tampil di Publik)</option>
            <option value="edited_screenshot">Edited Screenshot (Arsip Studio)</option>
          </select>
        </div>

        <div>
          <label class="block font-semibold text-[#322633] mb-1">Background Color</label>
          <div class="flex items-center gap-1.5">
            <button
              v-for="c in ['#FFF8F0', '#FFFFFF', '#F48FB1', '#C7B9F5', '#322633']"
              :key="c"
              type="button"
              class="w-6 h-6 rounded-full border cursor-pointer"
              :class="bgColor === c ? 'ring-2 ring-[#322633]' : 'border-[#EEE5E1]'"
              :style="{ backgroundColor: c }"
              @click="bgColor = c"
            />
            <input v-model="bgColor" type="color" class="w-7 h-6 rounded cursor-pointer border-0" />
          </div>
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="flex-1">
            <label class="block font-semibold text-[#322633] mb-1">Format &amp; Quality</label>
            <div class="flex items-center gap-2">
              <select v-model="outputFormat" class="rounded-lg bg-white border border-[#EEE5E1] px-2 py-1.5">
                <option value="image/webp">WebP</option>
                <option value="image/jpeg">JPEG</option>
              </select>
              <span class="text-[11px] text-[#827A7C]">{{ Math.round(outputQuality * 100) }}%</span>
            </div>
          </div>
          <label class="inline-flex items-center gap-1.5 font-semibold text-[#322633] pt-4">
            <input v-model="addShadow" type="checkbox" class="accent-[#322633]" /> Shadow
          </label>
        </div>
      </div>

      <!-- Composite Final Preview -->
      <div v-if="previewCompositeUrl" class="flex items-center gap-4 bg-white border border-[#EEE5E1] rounded-xl p-3">
        <img :src="previewCompositeUrl" alt="Final Preview" class="w-20 h-28 object-contain rounded-lg border border-[#EEE5E1] bg-[#FFF9F2]" />
        <div class="flex-1 text-xs space-y-1">
          <p class="font-bold text-[#322633]">Preview Hasil Akhir</p>
          <p class="text-[#827A7C]">File baru akan di-render dan disimpan ke Laravel Storage tanpa mengubah screenshot original.</p>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="flex items-center justify-end gap-2 pt-2">
        <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold text-[#322633] cursor-pointer" @click="emit('cancel')">
          Batal
        </button>
        <button
          type="button"
          :disabled="saving"
          class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] disabled:opacity-60 cursor-pointer"
          @click="handleSave"
        >
          <Save class="w-4 h-4 text-[#E98EAD]" />
          <span>{{ saving ? 'Menyimpan...' : 'Simpan Hasil ke Storage' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
