<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Search, Eye, CheckCircle2, XCircle, Plus, Edit3 } from 'lucide-vue-next'
import { adminService, type AdminStoreState } from '@/services/admin.service'
import { formatUiLabel } from '@/utils/formatters'
import StudioSelect from './template-studio/StudioSelect.vue'
import { apiConfig, fetchProtectedBlobUrl } from '@/services/apiClient'
import type { AdminOrderRecord, AdminOrderStatus, AdminSectionKey, AdminTransactionRecord } from '@/types/admin'
import type { PaymentMethod } from '@/types/commerce'

const props = defineProps<{
  section: AdminSectionKey
  state: AdminStoreState
}>()

const emit = defineEmits<{
  updated: [state: AdminStoreState, message: string]
  error: [message: string]
}>()

const cloneItem = <T>(val: T): T => JSON.parse(JSON.stringify(val)) as T

// ORDERS
const orderSearch = ref('')
const orderStatusFilter = ref<'all' | AdminOrderStatus>('all')
const selectedOrder = ref<AdminOrderRecord | null>(null)
const orderNextStatus = ref<AdminOrderStatus>('processing')
const orderNoteInput = ref('')

const filteredOrders = computed(() =>
  props.state.orders.filter((o) => {
    const matchStatus = orderStatusFilter.value === 'all' || o.order_status === orderStatusFilter.value
    const q = orderSearch.value.toLowerCase()
    const matchQ =
      !q ||
      o.order_number.toLowerCase().includes(q) ||
      o.customer_name.toLowerCase().includes(q) ||
      o.package_name.toLowerCase().includes(q)
    return matchStatus && matchQ
  })
)

function openOrderDetail(ord: AdminOrderRecord) {
  selectedOrder.value = cloneItem(ord)
  orderNextStatus.value = ord.order_status
  orderNoteInput.value = ord.internal_notes
}

function saveOrderStatus() {
  if (!selectedOrder.value) return
  try {
    const next = adminService.updateOrderStatus(
      selectedOrder.value.order_number,
      orderNextStatus.value,
      orderNoteInput.value
    )
    selectedOrder.value = null
    emit('updated', next, 'Status pesanan berhasil diperbarui.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal memperbarui pesanan.')
  }
}

// PAYMENT METHODS
const editingMethod = ref<PaymentMethod | null>(null)
function openNewMethod() {
  editingMethod.value = {
    id: `pm-${Date.now()}`,
    name: '',
    code: '',
    category: 'bank_transfer',
    description: '',
    logo: null,
    instructions: ['Lakukan transfer sesuai nominal', 'Unggah bukti transfer'],
    account_name: 'SVARA BAHAGIA STUDIO',
    account_number: '',
    admin_fee: 0,
    is_active: true,
    provider: 'manual',
    sort_order: props.state.paymentMethods.length + 1,
  }
}
function saveMethod() {
  if (!editingMethod.value || !editingMethod.value.name.trim()) return
  try {
    editingMethod.value.code =
      editingMethod.value.code.trim() ||
      editingMethod.value.name.toLowerCase().replace(/\s+/g, '_')
    const next = adminService.upsertPaymentMethod(editingMethod.value)
    editingMethod.value = null
    emit('updated', next, 'Metode pembayaran berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan metode pembayaran.')
  }
}

// TRANSACTIONS & VERIFICATION
const previewTrx = ref<AdminTransactionRecord | null>(null)
const resolvedProofSrc = ref<string>('')
const rejectReason = ref('')

watch(previewTrx, async (trx) => {
  if (!trx) {
    resolvedProofSrc.value = ''
    return
  }
  if (!apiConfig.useMock && trx.proof_url && trx.proof_url.includes('/api/admin/')) {
    try {
      resolvedProofSrc.value = await fetchProtectedBlobUrl(trx.proof_url)
    } catch {
      resolvedProofSrc.value = ''
    }
  } else {
    resolvedProofSrc.value = trx.proof_url
  }
})

function handleVerify(action: 'verified' | 'rejected') {
  if (!previewTrx.value) return
  try {
    const next = adminService.verifyTransaction(
      previewTrx.value.transaction_id,
      action,
      action === 'rejected' ? rejectReason.value : undefined
    )
    previewTrx.value = null
    rejectReason.value = ''
    emit(
      'updated',
      next,
      action === 'verified'
        ? 'Pembayaran terverifikasi! Pesanan otomatis masuk tahap Processing.'
        : 'Pembayaran ditolak dengan alasan tercatat.'
    )
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal memproses verifikasi.')
  }
}

function statusClass(status: string) {
  if (status === 'paid' || status === 'completed' || status === 'verified') {
    return 'bg-[#399B79]/15 text-[#399B79]'
  }
  if (status === 'pending_verification' || status === 'waiting_payment' || status === 'processing') {
    return 'bg-[#D9A441]/15 text-[#D9A441]'
  }
  return 'bg-[#D96C75]/15 text-[#D96C75]'
}
</script>

<template>
  <div class="space-y-6">
    <!-- PESANAN -->
    <div v-if="section === 'orders'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Manajemen Pesanan</h2>
          <p class="text-xs text-[#827A7C]">Pantau, filter, dan kelola alur status pesanan pelanggan.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <Search class="w-4 h-4 text-[#827A7C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input v-model="orderSearch" type="text" placeholder="Cari Order ID / Pelanggan..." class="rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] pl-9 pr-3 py-2 text-xs" />
          </div>
          <div class="w-44">
            <StudioSelect
              :model-value="orderStatusFilter"
              :options="[
                { value: 'all', label: 'Semua Status' },
                { value: 'pending', label: 'Pending' },
                { value: 'waiting_payment', label: 'Waiting Payment' },
                { value: 'processing', label: 'Processing' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
              ]"
              @update:model-value="(v) => (orderStatusFilter = v as typeof orderStatusFilter)"
            />
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[680px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Order ID</th>
              <th class="py-2.5 pr-3">Pelanggan</th>
              <th class="py-2.5 pr-3">Paket &amp; Template</th>
              <th class="py-2.5 pr-3">Total</th>
              <th class="py-2.5 pr-3">Order</th>
              <th class="py-2.5 pr-3">Bayar</th>
              <th class="py-2.5 text-right">Detail</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="filteredOrders.length === 0">
              <td colspan="7" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data pesanan yang sesuai.
              </td>
            </tr>
            <tr v-for="ord in filteredOrders" :key="ord.order_number">
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ ord.order_number }}</td>
              <td class="py-3 pr-3">
                <p class="font-semibold">{{ ord.customer_name }}</p>
                <p class="text-[11px] text-[#827A7C]">{{ ord.customer_whatsapp }}</p>
              </td>
              <td class="py-3 pr-3 text-xs">{{ ord.package_name }} • {{ ord.template_name }}</td>
              <td class="py-3 pr-3 font-semibold">Rp{{ ord.total_amount.toLocaleString('id-ID') }}</td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statusClass(ord.order_status)">{{ formatUiLabel(ord.order_status) }}</span>
              </td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statusClass(ord.payment_status)">{{ formatUiLabel(ord.payment_status) }}</span>
              </td>
              <td class="py-3 text-right">
                <button type="button" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF9F2] border border-[#EEE5E1] text-xs font-semibold hover:border-[#322633] cursor-pointer" @click="openOrderDetail(ord)">
                  <Eye class="w-3.5 h-3.5" /><span>Kelola</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- METODE PEMBAYARAN -->
    <div v-else-if="section === 'payment-methods'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Metode Pembayaran (Manual &amp; QRIS)</h2>
          <p class="text-xs text-[#827A7C]">Metode aktif otomatis tersedia pada halaman checkout pelanggan.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewMethod">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Metode</span>
        </button>
      </div>

      <div
        v-if="state.paymentMethods.length === 0"
        class="rounded-2xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] p-10 text-center text-xs text-[#827A7C]"
      >
        Belum ada metode pembayaran. Klik <strong>Tambah Metode</strong> untuk menambahkan.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article v-for="pm in state.paymentMethods" :key="pm.id" class="rounded-2xl bg-[#FFF9F2] border border-[#EEE5E1] p-5 flex items-start justify-between gap-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase" :class="pm.is_active ? 'bg-[#399B79]/15 text-[#399B79]' : 'bg-[#827A7C]/15 text-[#827A7C]'">
                {{ pm.is_active ? 'Aktif' : 'Nonaktif' }}
              </span>
              <span class="text-[11px] text-[#827A7C]">{{ formatUiLabel(pm.category) }}</span>
            </div>
            <h3 class="font-serif text-lg font-bold text-[#322633]">{{ pm.name }}</h3>
            <p v-if="pm.account_number" class="text-xs font-semibold text-[#292329]">{{ pm.account_number }} • a.n. {{ pm.account_name }}</p>
            <p class="text-xs text-[#827A7C]">{{ pm.description }}</p>
          </div>
          <button type="button" class="p-2 rounded-lg bg-white border border-[#EEE5E1] hover:border-[#322633] cursor-pointer" @click="editingMethod = cloneItem(pm)">
            <Edit3 class="w-4 h-4" />
          </button>
        </article>
      </div>
    </div>

    <!-- TRANSAKSI & VERIFIKASI BUKTI PEMBAYARAN -->
    <div v-else-if="section === 'transactions'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div>
        <h2 class="font-serif text-xl font-bold text-[#322633]">Verifikasi Pembayaran &amp; Transaksi</h2>
        <p class="text-xs text-[#827A7C]">Periksa bukti transfer pelanggan, setujui (Paid) atau tolak dengan alasan.</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[680px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">ID Transaksi</th>
              <th class="py-2.5 pr-3">Order ID</th>
              <th class="py-2.5 pr-3">Pelanggan</th>
              <th class="py-2.5 pr-3">Metode</th>
              <th class="py-2.5 pr-3">Nominal</th>
              <th class="py-2.5 pr-3">Status</th>
              <th class="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.transactions.length === 0">
              <td colspan="7" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data transaksi pembayaran.
              </td>
            </tr>
            <tr v-for="trx in state.transactions" :key="trx.transaction_id">
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ trx.transaction_id }}</td>
              <td class="py-3 pr-3 font-semibold">{{ trx.order_number }}</td>
              <td class="py-3 pr-3">{{ trx.customer_name }}</td>
              <td class="py-3 pr-3 text-xs text-[#827A7C]">{{ trx.method_name }}</td>
              <td class="py-3 pr-3 font-semibold">Rp{{ trx.amount.toLocaleString('id-ID') }}</td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statusClass(trx.status)">{{ formatUiLabel(trx.status) }}</span>
              </td>
              <td class="py-3 text-right">
                <button type="button" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="previewTrx = cloneItem(trx)">
                  <Eye class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Periksa Bukti</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODALS -->
    <Teleport to="body">
      <!-- Order Detail Modal -->
      <div v-if="selectedOrder" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="selectedOrder = null">
        <div class="w-full max-w-lg rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-[#EEE5E1] pb-3">
            <div>
              <p class="text-[11px] uppercase tracking-widest text-[#E98EAD] font-bold">{{ selectedOrder.order_number }}</p>
              <h3 class="font-serif text-xl font-bold text-[#322633]">{{ selectedOrder.customer_name }}</h3>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-semibold" :class="statusClass(selectedOrder.payment_status)">{{ selectedOrder.payment_status }}</span>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs bg-[#FFF9F2] rounded-xl p-4 border border-[#EEE5E1]">
            <div><p class="text-[#827A7C]">Paket</p><p class="font-semibold">{{ selectedOrder.package_name }}</p></div>
            <div><p class="text-[#827A7C]">Template</p><p class="font-semibold">{{ selectedOrder.template_name }}</p></div>
            <div><p class="text-[#827A7C]">Total Pembayaran</p><p class="font-bold text-[#322633]">Rp{{ selectedOrder.total_amount.toLocaleString('id-ID') }}</p></div>
            <div><p class="text-[#827A7C]">WhatsApp</p><p class="font-semibold">{{ selectedOrder.customer_whatsapp }}</p></div>
          </div>

          <div class="space-y-2">
            <label class="block text-xs font-semibold">Ubah Status Pesanan</label>
            <StudioSelect
              :model-value="orderNextStatus"
              :options="[
                { value: 'pending', label: 'Pending' },
                { value: 'waiting_payment', label: 'Waiting Payment' },
                { value: 'processing', label: 'Processing' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
              ]"
              @update:model-value="(v) => (orderNextStatus = v as typeof orderNextStatus)"
            />
            <label class="block text-xs font-semibold pt-1">Catatan Internal</label>
            <textarea v-model="orderNoteInput" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2 text-sm" />
          </div>

          <div class="space-y-1.5 pt-2 border-t border-[#EEE5E1]">
            <p class="text-xs font-bold text-[#322633]">Riwayat Status</p>
            <div v-for="(h, i) in selectedOrder.status_history" :key="i" class="text-[11px] text-[#827A7C]">
              • <strong class="text-[#322633]">{{ formatUiLabel(h.status) }}</strong> — {{ h.note }}
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="selectedOrder = null">Tutup</button>
            <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveOrderStatus">Simpan Status</button>
          </div>
        </div>
      </div>

      <!-- Payment Method Modal -->
      <div v-if="editingMethod" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingMethod = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Metode Pembayaran</h3>
          <input v-model="editingMethod.name" type="text" placeholder="Nama Metode (mis. Bank BCA / QRIS)" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <StudioSelect
            v-model="editingMethod.category"
            :options="[
              { value: 'bank_transfer', label: 'Transfer Bank' },
              { value: 'e_wallet', label: 'E-Wallet' },
              { value: 'qris', label: 'QRIS' },
            ]"
          />
          <input v-model="editingMethod.account_number" type="text" placeholder="Nomor Rekening / Tujuan" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="editingMethod.account_name" type="text" placeholder="Nama Pemilik Rekening" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between">
            <label class="inline-flex items-center gap-2 text-xs font-semibold">
              <input v-model="editingMethod.is_active" type="checkbox" class="accent-[#322633]" /> Aktif
            </label>
            <div class="space-x-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingMethod = null">Batal</button>
              <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveMethod">Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Transaction Verification Modal -->
      <div v-if="previewTrx" class="fixed inset-0 z-50 bg-[#292329]/60 backdrop-blur-xs flex items-center justify-center p-4" @click.self="previewTrx = null">
        <div class="w-full max-w-lg rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
          <div class="flex items-center justify-between">
            <h3 class="font-serif text-xl font-bold text-[#322633]">Bukti Transfer {{ previewTrx.transaction_id }}</h3>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statusClass(previewTrx.status)">{{ formatUiLabel(previewTrx.status) }}</span>
          </div>

          <img v-if="resolvedProofSrc" :src="resolvedProofSrc" alt="Bukti Transfer" class="w-full max-h-64 object-cover rounded-xl border border-[#EEE5E1]" />
          <div v-else class="w-full h-32 rounded-xl border border-dashed border-[#EEE5E1] bg-[#FFF9F2] flex items-center justify-center text-xs text-[#827A7C]">
            Bukti transfer belum tersedia atau gagal dimuat.
          </div>

          <div class="text-xs space-y-1 bg-[#FFF9F2] p-4 rounded-xl border border-[#EEE5E1]">
            <p><strong>Order:</strong> {{ previewTrx.order_number }} — {{ previewTrx.customer_name }}</p>
            <p><strong>Metode Snapshot:</strong> {{ previewTrx.method_snapshot }}</p>
            <p><strong>Nominal:</strong> Rp{{ previewTrx.amount.toLocaleString('id-ID') }}</p>
            <p v-if="previewTrx.verified_by"><strong>Diverifikasi oleh:</strong> {{ previewTrx.verified_by }}</p>
            <p v-if="previewTrx.rejection_reason" class="text-[#D96C75]"><strong>Alasan Penolakan:</strong> {{ previewTrx.rejection_reason }}</p>
          </div>

          <div v-if="previewTrx.status !== 'verified'" class="space-y-3 pt-2">
            <input v-model="rejectReason" type="text" placeholder="Isi alasan penolakan (wajib jika ditolak)" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
            <div class="flex items-center gap-2.5">
              <button type="button" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#399B79] text-white text-xs font-semibold cursor-pointer" @click="handleVerify('verified')">
                <CheckCircle2 class="w-4 h-4" /><span>Verifikasi (Paid)</span>
              </button>
              <button type="button" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#D96C75] text-white text-xs font-semibold cursor-pointer" @click="handleVerify('rejected')">
                <XCircle class="w-4 h-4" /><span>Tolak Bukti</span>
              </button>
            </div>
          </div>

          <div class="text-right">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="previewTrx = null">Tutup</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
