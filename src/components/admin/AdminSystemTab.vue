<script setup lang="ts">
import { ref, watch } from 'vue'
import { Plus, Save, ShieldCheck } from 'lucide-vue-next'
import { ALL_ADMIN_PERMISSIONS } from '@/mocks/adminMocks'
import { adminService, type AdminStoreState } from '@/services/admin.service'
import StudioSelect from './template-studio/StudioSelect.vue'
import type { AdminPermission, AdminSectionKey, AdminUserRecord, AdminWebsiteSettings } from '@/types/admin'

const props = defineProps<{
  section: AdminSectionKey
  state: AdminStoreState
}>()

const emit = defineEmits<{
  updated: [state: AdminStoreState, message: string]
  error: [message: string]
}>()

const cloneItem = <T>(val: T): T => JSON.parse(JSON.stringify(val)) as T

// Admin Users
const editingUser = ref<AdminUserRecord | null>(null)
function openNewUser() {
  editingUser.value = {
    id: `adm-${Date.now()}`,
    name: '',
    email: '',
    role: 'admin',
    is_active: true,
    avatar_initials: 'AD',
    last_login_at: '-',
    created_at: new Date().toISOString(),
  }
}
function saveUser() {
  if (!editingUser.value || !editingUser.value.name.trim() || !editingUser.value.email.trim()) return
  try {
    editingUser.value.avatar_initials = editingUser.value.name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    const next = adminService.upsertAdminUser(editingUser.value)
    editingUser.value = null
    emit('updated', next, 'Akun admin berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan akun admin.')
  }
}

// Staff Permissions Matrix
const staffPerms = ref<AdminPermission[]>([...props.state.staffPermissions])
watch(
  () => props.state.staffPermissions,
  (val) => {
    staffPerms.value = [...val]
  }
)
function togglePerm(perm: AdminPermission) {
  if (staffPerms.value.includes(perm)) {
    staffPerms.value = staffPerms.value.filter((p) => p !== perm)
  } else {
    staffPerms.value.push(perm)
  }
}
function savePermissions() {
  try {
    const next = adminService.updateStaffPermissions(staffPerms.value)
    emit('updated', next, 'Permissions role Admin berhasil diperbarui.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal memperbarui permissions.')
  }
}

// Website Settings
const settings = ref<AdminWebsiteSettings>(cloneItem(props.state.settings))
watch(
  () => props.state.settings,
  (val) => {
    settings.value = cloneItem(val)
  }
)
function saveSettings() {
  try {
    const next = adminService.updateWebsiteSettings(settings.value)
    emit('updated', next, 'Pengaturan Website & SEO berhasil disimpan.')
  } catch (e) {
    emit('error', e instanceof Error ? e.message : 'Gagal menyimpan pengaturan.')
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- ADMIN & PENGGUNA -->
    <div v-if="section === 'users'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Admin &amp; Pengguna</h2>
          <p class="text-xs text-[#827A7C]">Kelola akun Super Admin dan Admin Staff.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="openNewUser">
          <Plus class="w-4 h-4 text-[#E98EAD]" /><span>Tambah Admin</span>
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[580px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Nama</th>
              <th class="py-2.5 pr-3">Email</th>
              <th class="py-2.5 pr-3">Role</th>
              <th class="py-2.5 pr-3">Status</th>
              <th class="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.users.length === 0">
              <td colspan="5" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada data admin atau pengguna.
              </td>
            </tr>
            <tr v-for="u in state.users" :key="u.id">
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ u.name }}</td>
              <td class="py-3 pr-3 text-[#827A7C]">{{ u.email }}</td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold" :class="u.role === 'super_admin' ? 'bg-[#322633] text-[#FFF9F2]' : 'bg-[#F3B4C8]/35 text-[#322633]'">
                  {{ u.role === 'super_admin' ? 'Super Admin' : 'Admin' }}
                </span>
              </td>
              <td class="py-3 pr-3">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold" :class="u.is_active ? 'bg-[#399B79]/15 text-[#399B79]' : 'bg-[#D96C75]/15 text-[#D96C75]'">
                  {{ u.is_active ? 'Aktif' : 'Nonaktif' }}
                </span>
              </td>
              <td class="py-3 text-right">
                <button type="button" class="text-xs font-semibold text-[#322633] hover:text-[#E98EAD] cursor-pointer" @click="editingUser = cloneItem(u)">
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ROLES & PERMISSIONS -->
    <div v-else-if="section === 'roles'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EEE5E1] pb-4">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Roles &amp; Permissions</h2>
          <p class="text-xs text-[#827A7C]">Super Admin memiliki akses penuh. Atur izin spesifik untuk role Admin di bawah ini.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="savePermissions">
          <ShieldCheck class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Izin Admin</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <label
          v-for="p in ALL_ADMIN_PERMISSIONS"
          :key="p.key"
          class="flex items-start gap-2.5 rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] p-3.5 cursor-pointer hover:border-[#E98EAD]"
        >
          <input
            type="checkbox"
            :checked="staffPerms.includes(p.key)"
            class="mt-0.5 accent-[#322633]"
            @change="togglePerm(p.key)"
          />
          <div>
            <p class="text-xs font-semibold text-[#322633]">{{ p.label }}</p>
            <p class="text-[10px] text-[#827A7C]">{{ p.group }} • {{ p.key }}</p>
          </div>
        </label>
      </div>
    </div>

    <!-- PENGATURAN WEBSITE & SEO -->
    <div v-else-if="section === 'settings'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 sm:p-8 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EEE5E1] pb-4">
        <div>
          <h2 class="font-serif text-xl font-bold text-[#322633]">Pengaturan Website &amp; SEO</h2>
          <p class="text-xs text-[#827A7C]">Kelola metadata SEO dan status operasional website publik.</p>
        </div>
        <button type="button" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap cursor-pointer" @click="saveSettings">
          <Save class="w-4 h-4 text-[#E98EAD]" /><span>Simpan Pengaturan</span>
        </button>
      </div>

      <div class="space-y-4">
        <div><label class="block text-xs font-semibold mb-1">Judul Website (Title)</label><input v-model="settings.site_title" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">Tagline</label><input v-model="settings.site_tagline" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">Meta Description</label><textarea v-model="settings.meta_description" rows="2" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <div><label class="block text-xs font-semibold mb-1">Meta Keywords</label><input v-model="settings.meta_keywords" type="text" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" /></div>
        <label class="inline-flex items-center gap-2 text-xs font-semibold text-[#D96C75]">
          <input v-model="settings.maintenance_mode" type="checkbox" class="accent-[#D96C75]" /> Aktifkan Mode Maintenance
        </label>
      </div>
    </div>

    <!-- ACTIVITY LOG -->
    <div v-else-if="section === 'activity-logs'" class="rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
      <div>
        <h2 class="font-serif text-xl font-bold text-[#322633]">Activity Log (Audit Trail)</h2>
        <p class="text-xs text-[#827A7C]">Catatan seluruh aksi sensitif &amp; perubahan data. Bersifat read-only demi keamanan audit.</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[560px] text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
              <th class="py-2.5 pr-3">Actor</th>
              <th class="py-2.5 pr-3">Modul</th>
              <th class="py-2.5 pr-3">Aktivitas</th>
              <th class="py-2.5">Waktu</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EEE5E1]">
            <tr v-if="state.activityLogs.length === 0">
              <td colspan="4" class="py-10 text-center text-xs text-[#827A7C]">
                Belum ada catatan aktivitas.
              </td>
            </tr>
            <tr v-for="log in state.activityLogs" :key="log.id">
              <td class="py-3 pr-3 font-semibold text-[#322633]">{{ log.actor_name }}</td>
              <td class="py-3 pr-3 text-[#827A7C]">{{ log.module }}</td>
              <td class="py-3 pr-3">{{ log.activity }}</td>
              <td class="py-3 text-xs text-[#827A7C]">{{ new Date(log.timestamp).toLocaleString('id-ID') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL USER -->
    <Teleport to="body">
      <div v-if="editingUser" class="fixed inset-0 z-50 bg-[#292329]/55 backdrop-blur-xs flex items-center justify-center p-4" @click.self="editingUser = null">
        <div class="w-full max-w-md rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4 shadow-2xl">
          <h3 class="font-serif text-xl font-bold text-[#322633]">Form Admin &amp; Pengguna</h3>
          <input v-model="editingUser.name" type="text" placeholder="Nama Lengkap" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <input v-model="editingUser.email" type="email" placeholder="Email" class="w-full rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-3.5 py-2.5 text-sm" />
          <div class="flex items-center justify-between gap-3">
            <div class="w-44">
              <StudioSelect
                v-model="editingUser.role"
                :options="[
                  { value: 'admin', label: 'Admin' },
                  { value: 'super_admin', label: 'Super Admin' },
                ]"
              />
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-semibold">
              <input v-model="editingUser.is_active" type="checkbox" class="accent-[#322633]" /> Aktif
            </label>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-[#EEE5E1] text-xs font-semibold cursor-pointer" @click="editingUser = null">Batal</button>
            <button type="button" class="px-4 py-2 rounded-xl bg-[#322633] text-white text-xs font-semibold cursor-pointer" @click="saveUser">Simpan</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
