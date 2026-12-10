import {
  ALL_ADMIN_PERMISSIONS,
  DEFAULT_STAFF_PERMISSIONS,
  INITIAL_ABOUT_CONTENT,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_ADMIN_USERS,
  INITIAL_CONTACT_FOOTER,
  INITIAL_CUSTOMER_INVITATIONS,
  INITIAL_FAQS,
  INITIAL_HOMEPAGE_CONTENT,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PORTFOLIOS,
  INITIAL_SERVICES,
  INITIAL_TEMPLATES,
  INITIAL_TESTIMONIALS,
  INITIAL_TRANSACTIONS,
  INITIAL_WEBSITE_SETTINGS,
} from '@/mocks/adminMocks'
import { MOCK_EVENT_CATEGORIES, MOCK_PACKAGES, MOCK_PAYMENT_METHODS } from '@/mocks/commerceMocks'
import { apiConfig, apiRequest } from '@/services/apiClient'
import type {
  AdminAboutContent,
  AdminActivityLog,
  AdminContactFooterContent,
  AdminCustomerInvitationRecord,
  AdminFaqRecord,
  AdminHomepageContent,
  AdminNotificationItem,
  AdminOrderRecord,
  AdminOrderStatus,
  AdminPermission,
  AdminPortfolioRecord,
  AdminSectionKey,
  AdminServiceRecord,
  AdminSession,
  AdminTemplateRecord,
  AdminTestimonialRecord,
  AdminTransactionRecord,
  AdminUserRecord,
  AdminWebsiteSettings,
} from '@/types/admin'
import type { EventCategoryRecord, InvitationPackage, PaymentMethod } from '@/types/commerce'

const ADMIN_STATE_KEY = 'svara_bahagia_admin_state_v1'
const ADMIN_SESSION_KEY = 'svara_bahagia_admin_session_v1'

export interface AdminDashboardSummary {
  total_orders: number
  total_revenue: number
  total_invitations: number
  total_customers: number
  pending_orders: number
  pending_payment_verification: number
}

export interface AdminStoreState {
  dashboardSummary?: AdminDashboardSummary
  users: AdminUserRecord[]
  staffPermissions: AdminPermission[]
  homepage: AdminHomepageContent
  about: AdminAboutContent
  services: AdminServiceRecord[]
  packages: InvitationPackage[]
  portfolios: AdminPortfolioRecord[]
  testimonials: AdminTestimonialRecord[]
  faqs: AdminFaqRecord[]
  contactFooter: AdminContactFooterContent
  categories: EventCategoryRecord[]
  templates: AdminTemplateRecord[]
  customerInvitations: AdminCustomerInvitationRecord[]
  orders: AdminOrderRecord[]
  paymentMethods: PaymentMethod[]
  transactions: AdminTransactionRecord[]
  activityLogs: AdminActivityLog[]
  notifications: AdminNotificationItem[]
  settings: AdminWebsiteSettings
}

type ApiErrorHandler = (message: string) => void
let apiErrorHandler: ApiErrorHandler | null = null

export function setAdminApiErrorHandler(handler: ApiErrorHandler | null) {
  apiErrorHandler = handler
}

function fireAndForget(promise: Promise<unknown>, fallbackMsg: string) {
  if (apiConfig.useMock) return
  promise.catch((err) => {
    const msg = err instanceof Error ? err.message : fallbackMsg
    console.error('[SVARA API]', msg)
    apiErrorHandler?.(msg)
  })
}

function isPersistedId(id: string | number | undefined): boolean {
  if (id === undefined || id === null) return false
  const s = String(id).trim()
  return /^\d+$/.test(s)
}

const cloneDeep = <T>(val: T): T => JSON.parse(JSON.stringify(val)) as T

function getDefaultState(): AdminStoreState {
  return {
    users: cloneDeep(INITIAL_ADMIN_USERS),
    staffPermissions: [...DEFAULT_STAFF_PERMISSIONS],
    homepage: cloneDeep(INITIAL_HOMEPAGE_CONTENT),
    about: cloneDeep(INITIAL_ABOUT_CONTENT),
    services: cloneDeep(INITIAL_SERVICES),
    packages: cloneDeep(MOCK_PACKAGES),
    portfolios: cloneDeep(INITIAL_PORTFOLIOS),
    testimonials: cloneDeep(INITIAL_TESTIMONIALS),
    faqs: cloneDeep(INITIAL_FAQS),
    contactFooter: cloneDeep(INITIAL_CONTACT_FOOTER),
    categories: cloneDeep(MOCK_EVENT_CATEGORIES),
    templates: cloneDeep(INITIAL_TEMPLATES),
    customerInvitations: cloneDeep(INITIAL_CUSTOMER_INVITATIONS),
    orders: cloneDeep(INITIAL_ORDERS),
    paymentMethods: cloneDeep(MOCK_PAYMENT_METHODS),
    transactions: cloneDeep(INITIAL_TRANSACTIONS),
    activityLogs: cloneDeep(INITIAL_ACTIVITY_LOGS),
    notifications: cloneDeep(INITIAL_NOTIFICATIONS),
    settings: cloneDeep(INITIAL_WEBSITE_SETTINGS),
  }
}

function loadState(): AdminStoreState {
  try {
    const raw = localStorage.getItem(ADMIN_STATE_KEY)
    if (!raw) return getDefaultState()
    return { ...getDefaultState(), ...(JSON.parse(raw) as Partial<AdminStoreState>) }
  } catch {
    return getDefaultState()
  }
}

function saveState(state: AdminStoreState) {
  try {
    localStorage.setItem(ADMIN_STATE_KEY, JSON.stringify(state))
  } catch {
    // ignore storage quota errors
  }
}

function getSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY)
    return raw ? (JSON.parse(raw) as AdminSession) : null
  } catch {
    return null
  }
}

function saveSession(session: AdminSession | null) {
  try {
    if (!session) localStorage.removeItem(ADMIN_SESSION_KEY)
    else localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
  } catch {
    // ignore
  }
}

function appendLog(
  state: AdminStoreState,
  actor: AdminUserRecord,
  activity: string,
  module: string,
  recordId: string
) {
  state.activityLogs.unshift({
    id: `log-${Date.now()}`,
    actor_name: actor.name,
    actor_role: actor.role,
    activity,
    module,
    record_id: recordId,
    timestamp: new Date().toISOString(),
  })
}

function requirePermission(permission: AdminPermission): AdminUserRecord {
  const session = getSession()
  if (!session) throw new Error('Sesi admin tidak valid. Silakan login kembali.')
  if (session.user.role === 'super_admin') return session.user
  if (!session.permissions.includes(permission)) {
    throw new Error(`Akses ditolak: Anda tidak memiliki izin "${permission}".`)
  }
  return session.user
}

interface ApiEnvelope<T> {
  success: boolean
  message?: string
  data: T
}

function mapOrderRecord(o: Record<string, unknown>): AdminOrderRecord {
  return {
    id: String(o.id),
    order_number: String(o.order_number),
    customer_name: String(o.customer_name),
    customer_email: String(o.customer_email),
    customer_whatsapp: String(o.customer_whatsapp),
    package_name: String(o.package_name_snapshot || ''),
    template_name: String(o.template_name || 'Mulyo'),
    original_price: Number(o.original_price || 0),
    discount_amount: Number(o.discount_amount || 0),
    total_amount: Number(o.total_amount || 0),
    payment_method_name: String(o.payment_method_name || ''),
    order_status: (o.order_status as AdminOrderStatus) || 'waiting_payment',
    payment_status: (o.payment_status as AdminOrderRecord['payment_status']) || 'unpaid',
    internal_notes: String(o.internal_notes || ''),
    created_at: String(o.created_at || new Date().toISOString()),
    status_history: Array.isArray(o.status_history) ? o.status_history : [],
  }
}

function mapTransactionRecord(t: Record<string, unknown>): AdminTransactionRecord {
  return {
    id: String(t.id),
    transaction_id: String(t.transaction_id),
    order_number: String(t.order_number),
    customer_name: String(t.customer_name),
    method_name: String(t.method_name),
    method_snapshot: String(t.method_snapshot || t.method_name || ''),
    amount: Number(t.amount || 0),
    proof_url: String(t.proof_url || ''),
    uploaded_at: String(t.uploaded_at || ''),
    status: (t.status as AdminTransactionRecord['status']) || 'pending_verification',
    rejection_reason: t.rejection_reason ? String(t.rejection_reason) : undefined,
    verified_by: t.verified_by_name ? String(t.verified_by_name) : undefined,
    verified_at: t.verified_at ? String(t.verified_at) : undefined,
  }
}

function mapActivityLogRecord(l: Record<string, unknown>): AdminActivityLog {
  return {
    id: String(l.id),
    actor_name: String(l.actor_name),
    actor_role: (l.actor_role as AdminUserRecord['role']) || 'admin',
    activity: String(l.activity),
    module: String(l.module),
    record_id: String(l.record_id || ''),
    timestamp: String(l.created_at || new Date().toISOString()),
  }
}

async function safeGetApi<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await apiRequest<ApiEnvelope<T>>(endpoint)
    return res.data
  } catch {
    return null
  }
}

export const adminService = {
  getSession,

  hasPermission(permission: AdminPermission): boolean {
    const session = getSession()
    if (!session) return false
    if (session.user.role === 'super_admin') return true
    return session.permissions.includes(permission)
  },

  async loginAsync(email: string, password: string): Promise<AdminSession> {
    if (apiConfig.useMock) {
      return this.login(email, password)
    }

    const res = await apiRequest<
      ApiEnvelope<{
        user: AdminUserRecord
        permissions: AdminPermission[]
        token: string
      }>
    >('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    const session: AdminSession = {
      user: res.data.user,
      permissions: res.data.permissions,
      token: res.data.token,
    }
    saveSession(session)
    return session
  },

  login(email: string, password: string): AdminSession {
    const state = loadState()
    const normalizedEmail = email.trim().toLowerCase()
    const user = state.users.find((u) => u.email.toLowerCase() === normalizedEmail)

    if (!user || !user.is_active) {
      throw new Error('Akun tidak ditemukan atau sedang dinonaktifkan.')
    }

    const validPassword =
      (user.role === 'super_admin' && password === 'svara2026') ||
      (user.role === 'admin' && password === 'staff2026') ||
      password === 'svara2026'

    if (!validPassword) {
      throw new Error('Email atau kata sandi salah.')
    }

    user.last_login_at = new Date().toISOString()
    appendLog(state, user, 'Login ke Admin Dashboard', 'Autentikasi', user.id)
    saveState(state)

    const permissions =
      user.role === 'super_admin'
        ? ALL_ADMIN_PERMISSIONS.map((p) => p.key)
        : state.staffPermissions

    const session: AdminSession = {
      user,
      permissions,
      token: `svara-admin-${Date.now()}`,
    }
    saveSession(session)
    return session
  },

  async logoutAsync(): Promise<void> {
    if (!apiConfig.useMock && getSession()?.token) {
      try {
        await apiRequest('/api/admin/logout', { method: 'POST' })
      } catch {
        // ignore network errors on logout
      }
    }
    this.logout()
  },

  logout() {
    const session = getSession()
    if (session) {
      const state = loadState()
      appendLog(state, session.user, 'Logout dari Admin Dashboard', 'Autentikasi', session.user.id)
      saveState(state)
    }
    saveSession(null)
  },

  getState(): AdminStoreState {
    return loadState()
  },

  async syncNotifications(): Promise<AdminStoreState> {
    if (apiConfig.useMock) return loadState()
    const state = loadState()
    const notifications = await safeGetApi<AdminNotificationItem[]>('/api/admin/notifications')
    if (notifications) {
      state.notifications = notifications.map((n) => ({ ...n, id: String(n.id) }))
      saveState(state)
    }
    return state
  },

  async syncSection(section: AdminSectionKey): Promise<AdminStoreState> {
    if (apiConfig.useMock) return loadState()

    const state = loadState()

    switch (section) {
      case 'dashboard': {
        const data = await safeGetApi<{
          summary: AdminDashboardSummary
          recent_orders: Record<string, unknown>[]
          recent_activities: Record<string, unknown>[]
          popular_templates: AdminTemplateRecord[]
        }>('/api/admin/dashboard')
        if (data) {
          state.dashboardSummary = data.summary
          state.orders = (data.recent_orders || []).map(mapOrderRecord)
          state.activityLogs = (data.recent_activities || []).map(mapActivityLogRecord)
          state.templates = (data.popular_templates || []).map((t) => ({ ...t, id: String(t.id) }))
        }
        break
      }
      case 'homepage': {
        const data = await safeGetApi<AdminHomepageContent>('/api/admin/cms/homepage')
        if (data && Object.keys(data).length > 0) state.homepage = data
        break
      }
      case 'about': {
        const data = await safeGetApi<AdminAboutContent>('/api/admin/cms/about')
        if (data && Object.keys(data).length > 0) state.about = data
        break
      }
      case 'contact': {
        const data = await safeGetApi<AdminContactFooterContent>('/api/admin/cms/contact_footer')
        if (data && Object.keys(data).length > 0) state.contactFooter = data
        break
      }
      case 'settings': {
        const data = await safeGetApi<AdminWebsiteSettings>('/api/admin/cms/website_settings')
        if (data && Object.keys(data).length > 0) state.settings = data
        break
      }
      case 'services': {
        const data = await safeGetApi<AdminServiceRecord[]>('/api/admin/services')
        if (data) state.services = data.map((s) => ({ ...s, id: String(s.id) }))
        break
      }
      case 'packages': {
        const data = await safeGetApi<InvitationPackage[]>('/api/admin/packages')
        if (data) state.packages = data
        break
      }
      case 'portfolio': {
        const data = await safeGetApi<AdminPortfolioRecord[]>('/api/admin/portfolios')
        if (data) state.portfolios = data.map((p) => ({ ...p, id: String(p.id) }))
        break
      }
      case 'testimonials': {
        const data = await safeGetApi<AdminTestimonialRecord[]>('/api/admin/testimonials')
        if (data) state.testimonials = data.map((t) => ({ ...t, id: String(t.id) }))
        break
      }
      case 'faq': {
        const data = await safeGetApi<AdminFaqRecord[]>('/api/admin/faqs')
        if (data) state.faqs = data.map((f) => ({ ...f, id: String(f.id) }))
        break
      }
      case 'categories': {
        const data = await safeGetApi<EventCategoryRecord[]>('/api/admin/invitation-categories')
        if (data) state.categories = data
        break
      }
      case 'templates': {
        const [templates, categories] = await Promise.all([
          safeGetApi<AdminTemplateRecord[]>('/api/admin/invitation-templates'),
          safeGetApi<EventCategoryRecord[]>('/api/admin/invitation-categories'),
        ])
        if (templates) state.templates = templates.map((t) => ({ ...t, id: String(t.id) }))
        if (categories) state.categories = categories
        break
      }
      case 'template-studio': {
        // TemplateStudioTab manages its own API requests directly
        return state
      }
      case 'invitations': {
        const data = await safeGetApi<AdminCustomerInvitationRecord[]>('/api/admin/customer-invitations')
        if (data) state.customerInvitations = data.map((inv) => ({ ...inv, id: String(inv.id) }))
        break
      }
      case 'orders': {
        const data = await safeGetApi<Record<string, unknown>[]>('/api/admin/orders')
        if (data) state.orders = data.map(mapOrderRecord)
        break
      }
      case 'payment-methods': {
        const data = await safeGetApi<PaymentMethod[]>('/api/admin/payment-methods')
        if (data) state.paymentMethods = data
        break
      }
      case 'transactions': {
        const data = await safeGetApi<Record<string, unknown>[]>('/api/admin/transactions')
        if (data) state.transactions = data.map(mapTransactionRecord)
        break
      }
      case 'users': {
        const data = await safeGetApi<AdminUserRecord[]>('/api/admin/users')
        if (data) state.users = data.map((u) => ({ ...u, id: String(u.id) }))
        break
      }
      case 'roles': {
        const data = await safeGetApi<{ roles: Array<{ slug: string; permissions: AdminPermission[] }> }>('/api/admin/roles')
        if (data?.roles) {
          const adminRole = data.roles.find((r) => r.slug === 'admin')
          if (adminRole) state.staffPermissions = adminRole.permissions
        }
        break
      }
      case 'activity-logs': {
        const data = await safeGetApi<Record<string, unknown>[]>('/api/admin/activity-logs')
        if (data) state.activityLogs = data.map(mapActivityLogRecord)
        break
      }
    }

    saveState(state)
    return state
  },

  async syncFromBackend(): Promise<AdminStoreState> {
    if (apiConfig.useMock) return loadState()

    const state = loadState()

    const [
      homepage,
      about,
      contactFooter,
      settings,
      services,
      packages,
      portfolios,
      testimonials,
      faqs,
      categories,
      templates,
      invitations,
      orders,
      paymentMethods,
      transactions,
      users,
      rolesData,
      logs,
      notifications,
    ] = await Promise.all([
      safeGetApi<AdminHomepageContent>('/api/admin/cms/homepage'),
      safeGetApi<AdminAboutContent>('/api/admin/cms/about'),
      safeGetApi<AdminContactFooterContent>('/api/admin/cms/contact_footer'),
      safeGetApi<AdminWebsiteSettings>('/api/admin/cms/website_settings'),
      safeGetApi<AdminServiceRecord[]>('/api/admin/services'),
      safeGetApi<InvitationPackage[]>('/api/admin/packages'),
      safeGetApi<AdminPortfolioRecord[]>('/api/admin/portfolios'),
      safeGetApi<AdminTestimonialRecord[]>('/api/admin/testimonials'),
      safeGetApi<AdminFaqRecord[]>('/api/admin/faqs'),
      safeGetApi<EventCategoryRecord[]>('/api/admin/invitation-categories'),
      safeGetApi<AdminTemplateRecord[]>('/api/admin/invitation-templates'),
      safeGetApi<AdminCustomerInvitationRecord[]>('/api/admin/customer-invitations'),
      safeGetApi<Record<string, unknown>[]>('/api/admin/orders'),
      safeGetApi<PaymentMethod[]>('/api/admin/payment-methods'),
      safeGetApi<Record<string, unknown>[]>('/api/admin/transactions'),
      safeGetApi<AdminUserRecord[]>('/api/admin/users'),
      safeGetApi<{ roles: Array<{ slug: string; permissions: AdminPermission[] }> }>('/api/admin/roles'),
      safeGetApi<Record<string, unknown>[]>('/api/admin/activity-logs'),
      safeGetApi<AdminNotificationItem[]>('/api/admin/notifications'),
    ])

    if (homepage && Object.keys(homepage).length > 0) state.homepage = homepage
    if (about && Object.keys(about).length > 0) state.about = about
    if (contactFooter && Object.keys(contactFooter).length > 0) state.contactFooter = contactFooter
    if (settings && Object.keys(settings).length > 0) state.settings = settings
    if (services) state.services = services.map((s) => ({ ...s, id: String(s.id) }))
    if (packages) state.packages = packages
    if (portfolios) state.portfolios = portfolios.map((p) => ({ ...p, id: String(p.id) }))
    if (testimonials) state.testimonials = testimonials.map((t) => ({ ...t, id: String(t.id) }))
    if (faqs) state.faqs = faqs.map((f) => ({ ...f, id: String(f.id) }))
    if (categories) state.categories = categories
    if (templates) state.templates = templates.map((t) => ({ ...t, id: String(t.id) }))
    if (invitations) state.customerInvitations = invitations.map((inv) => ({ ...inv, id: String(inv.id) }))
    if (orders) state.orders = orders.map(mapOrderRecord)
    if (paymentMethods) state.paymentMethods = paymentMethods
    if (transactions) state.transactions = transactions.map(mapTransactionRecord)
    if (users) state.users = users.map((u) => ({ ...u, id: String(u.id) }))
    if (rolesData?.roles) {
      const adminRole = rolesData.roles.find((r) => r.slug === 'admin')
      if (adminRole) state.staffPermissions = adminRole.permissions
    }
    if (logs) state.activityLogs = logs.map(mapActivityLogRecord)
    if (notifications) state.notifications = notifications.map((n) => ({ ...n, id: String(n.id) }))

    saveState(state)
    return state
  },

  updateHomepage(payload: AdminHomepageContent): AdminStoreState {
    const actor = requirePermission('homepage.manage')
    const state = loadState()
    state.homepage = cloneDeep(payload)
    appendLog(state, actor, 'Memperbarui konten Beranda', 'Beranda', 'homepage')
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/cms/homepage', {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
      'Gagal menyimpan Beranda ke server'
    )
    return state
  },

  updateAbout(payload: AdminAboutContent): AdminStoreState {
    const actor = requirePermission('about.manage')
    const state = loadState()
    state.about = cloneDeep(payload)
    appendLog(state, actor, 'Memperbarui konten Tentang Kami', 'Tentang Kami', 'about')
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/cms/about', {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
      'Gagal menyimpan Tentang Kami ke server'
    )
    return state
  },

  upsertService(record: AdminServiceRecord): AdminStoreState {
    const actor = requirePermission('services.manage')
    const state = loadState()
    const idx = state.services.findIndex((s) => s.id === record.id)
    if (idx >= 0) {
      state.services[idx] = cloneDeep(record)
      appendLog(state, actor, `Mengubah layanan ${record.name}`, 'Layanan', record.id)
    } else {
      state.services.push(cloneDeep(record))
      appendLog(state, actor, `Menambah layanan ${record.name}`, 'Layanan', record.id)
    }
    saveState(state)

    const endpoint = isPersistedId(record.id) ? `/api/admin/services/${record.id}` : '/api/admin/services'
    const method = isPersistedId(record.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(record) }),
      'Gagal menyimpan layanan ke server'
    )
    return state
  },

  deleteService(id: string): AdminStoreState {
    const actor = requirePermission('services.manage')
    const state = loadState()
    state.services = state.services.filter((s) => s.id !== id)
    appendLog(state, actor, `Menghapus layanan ${id}`, 'Layanan', id)
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(apiRequest(`/api/admin/services/${id}`, { method: 'DELETE' }), 'Gagal menghapus layanan')
    }
    return state
  },

  upsertPackage(pkg: InvitationPackage): AdminStoreState {
    const actor = requirePermission('packages.manage')
    const state = loadState()
    const idx = state.packages.findIndex((p) => String(p.id) === String(pkg.id))
    if (idx >= 0) {
      state.packages[idx] = cloneDeep(pkg)
      appendLog(state, actor, `Memperbarui paket ${pkg.name} (Rp${pkg.price.toLocaleString('id-ID')})`, 'Paket & Harga', String(pkg.id))
    } else {
      state.packages.push(cloneDeep(pkg))
      appendLog(state, actor, `Menambah paket ${pkg.name}`, 'Paket & Harga', String(pkg.id))
    }
    saveState(state)

    const endpoint = isPersistedId(pkg.id) ? `/api/admin/packages/${pkg.id}` : '/api/admin/packages'
    const method = isPersistedId(pkg.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(pkg) }),
      'Gagal menyimpan paket ke server'
    )
    return state
  },

  duplicatePackage(id: number | string): AdminStoreState {
    const actor = requirePermission('packages.manage')
    const state = loadState()
    const source = state.packages.find((p) => String(p.id) === String(id))
    if (!source) throw new Error('Paket tidak ditemukan.')
    const copy: InvitationPackage = {
      ...cloneDeep(source),
      id: `pkg-${Date.now()}`,
      name: `${source.name} (Salinan)`,
      slug: `${source.slug}-copy-${Date.now().toString().slice(-4)}`,
      sort_order: state.packages.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    state.packages.push(copy)
    appendLog(state, actor, `Menduplikasi paket ${source.name}`, 'Paket & Harga', String(copy.id))
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/packages', { method: 'POST', body: JSON.stringify(copy) }),
      'Gagal menduplikasi paket ke server'
    )
    return state
  },

  deletePackage(id: number | string): AdminStoreState {
    const actor = requirePermission('packages.manage')
    const state = loadState()
    state.packages = state.packages.filter((p) => String(p.id) !== String(id))
    appendLog(state, actor, `Menghapus paket ${id}`, 'Paket & Harga', String(id))
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(apiRequest(`/api/admin/packages/${id}`, { method: 'DELETE' }), 'Gagal menghapus paket')
    }
    return state
  },

  upsertPortfolio(item: AdminPortfolioRecord): AdminStoreState {
    const actor = requirePermission('portfolio.manage')
    const state = loadState()
    const idx = state.portfolios.findIndex((p) => p.id === item.id)
    if (idx >= 0) {
      state.portfolios[idx] = cloneDeep(item)
      appendLog(state, actor, `Memperbarui portfolio ${item.title}`, 'Portfolio', item.id)
    } else {
      state.portfolios.push(cloneDeep(item))
      appendLog(state, actor, `Menambah portfolio ${item.title}`, 'Portfolio', item.id)
    }
    saveState(state)

    const endpoint = isPersistedId(item.id) ? `/api/admin/portfolios/${item.id}` : '/api/admin/portfolios'
    const method = isPersistedId(item.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(item) }),
      'Gagal menyimpan portfolio ke server'
    )
    return state
  },

  deletePortfolio(id: string): AdminStoreState {
    const actor = requirePermission('portfolio.manage')
    const state = loadState()
    state.portfolios = state.portfolios.filter((p) => p.id !== id)
    appendLog(state, actor, `Menghapus portfolio ${id}`, 'Portfolio', id)
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(apiRequest(`/api/admin/portfolios/${id}`, { method: 'DELETE' }), 'Gagal menghapus portfolio')
    }
    return state
  },

  upsertTestimonial(item: AdminTestimonialRecord): AdminStoreState {
    const actor = requirePermission('testimonials.manage')
    const state = loadState()
    const idx = state.testimonials.findIndex((t) => t.id === item.id)
    if (idx >= 0) state.testimonials[idx] = cloneDeep(item)
    else state.testimonials.push(cloneDeep(item))
    appendLog(state, actor, `Menyimpan testimoni ${item.customer_name}`, 'Testimoni', item.id)
    saveState(state)

    const endpoint = isPersistedId(item.id) ? `/api/admin/testimonials/${item.id}` : '/api/admin/testimonials'
    const method = isPersistedId(item.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(item) }),
      'Gagal menyimpan testimoni ke server'
    )
    return state
  },

  deleteTestimonial(id: string): AdminStoreState {
    const actor = requirePermission('testimonials.manage')
    const state = loadState()
    state.testimonials = state.testimonials.filter((t) => t.id !== id)
    appendLog(state, actor, `Menghapus testimoni ${id}`, 'Testimoni', id)
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(apiRequest(`/api/admin/testimonials/${id}`, { method: 'DELETE' }), 'Gagal menghapus testimoni')
    }
    return state
  },

  upsertFaq(item: AdminFaqRecord): AdminStoreState {
    const actor = requirePermission('faq.manage')
    const state = loadState()
    const idx = state.faqs.findIndex((f) => f.id === item.id)
    if (idx >= 0) state.faqs[idx] = cloneDeep(item)
    else state.faqs.push(cloneDeep(item))
    appendLog(state, actor, `Menyimpan FAQ`, 'FAQ', item.id)
    saveState(state)

    const endpoint = isPersistedId(item.id) ? `/api/admin/faqs/${item.id}` : '/api/admin/faqs'
    const method = isPersistedId(item.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(item) }),
      'Gagal menyimpan FAQ ke server'
    )
    return state
  },

  deleteFaq(id: string): AdminStoreState {
    const actor = requirePermission('faq.manage')
    const state = loadState()
    state.faqs = state.faqs.filter((f) => f.id !== id)
    appendLog(state, actor, `Menghapus FAQ ${id}`, 'FAQ', id)
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(apiRequest(`/api/admin/faqs/${id}`, { method: 'DELETE' }), 'Gagal menghapus FAQ')
    }
    return state
  },

  updateContactFooter(payload: AdminContactFooterContent): AdminStoreState {
    const actor = requirePermission('contact.manage')
    const state = loadState()
    state.contactFooter = cloneDeep(payload)
    appendLog(state, actor, 'Memperbarui Kontak & Footer', 'Kontak & Footer', 'contact-footer')
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/cms/contact_footer', {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
      'Gagal menyimpan Kontak & Footer ke server'
    )
    return state
  },

  upsertCategory(cat: EventCategoryRecord): AdminStoreState {
    const actor = requirePermission('categories.manage')
    const state = loadState()
    const idx = state.categories.findIndex((c) => String(c.id) === String(cat.id))
    if (idx >= 0) state.categories[idx] = cloneDeep(cat)
    else state.categories.push(cloneDeep(cat))
    appendLog(state, actor, `Menyimpan kategori ${cat.name}`, 'Kategori Undangan', String(cat.id))
    saveState(state)

    const endpoint = isPersistedId(cat.id)
      ? `/api/admin/invitation-categories/${cat.id}`
      : '/api/admin/invitation-categories'
    const method = isPersistedId(cat.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(cat) }),
      'Gagal menyimpan kategori ke server'
    )
    return state
  },

  deleteCategory(id: number | string): AdminStoreState {
    const actor = requirePermission('categories.manage')
    const state = loadState()
    const target = state.categories.find((c) => String(c.id) === String(id))
    if (target) {
      const hasTemplates = state.templates.some((t) => t.category.toLowerCase() === target.name.toLowerCase())
      if (hasTemplates) {
        throw new Error(`Kategori "${target.name}" masih memiliki template terhubung. Nonaktifkan saja daripada menghapus.`)
      }
    }
    state.categories = state.categories.filter((c) => String(c.id) !== String(id))
    appendLog(state, actor, `Menghapus kategori ${id}`, 'Kategori Undangan', String(id))
    saveState(state)

    if (isPersistedId(id)) {
      fireAndForget(
        apiRequest(`/api/admin/invitation-categories/${id}`, { method: 'DELETE' }),
        'Gagal menghapus kategori'
      )
    }
    return state
  },

  upsertTemplate(tpl: AdminTemplateRecord): AdminStoreState {
    const actor = requirePermission('templates.manage')
    const state = loadState()
    const idx = state.templates.findIndex((t) => t.id === tpl.id)
    if (idx >= 0) state.templates[idx] = cloneDeep(tpl)
    else state.templates.push(cloneDeep(tpl))
    appendLog(state, actor, `Menyimpan template ${tpl.name}`, 'Template Undangan', tpl.id)
    saveState(state)

    const endpoint = isPersistedId(tpl.id)
      ? `/api/admin/invitation-templates/${tpl.id}`
      : '/api/admin/invitation-templates'
    const method = isPersistedId(tpl.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method, body: JSON.stringify(tpl) }),
      'Gagal menyimpan template ke server'
    )
    return state
  },

  updateOrderStatus(orderNumber: string, status: AdminOrderStatus, internalNote: string): AdminStoreState {
    const actor = requirePermission('orders.manage')
    const state = loadState()
    const order = state.orders.find((o) => o.order_number === orderNumber)
    if (!order) throw new Error('Pesanan tidak ditemukan.')
    order.order_status = status
    order.internal_notes = internalNote
    order.status_history.unshift({
      status,
      note: internalNote || `Status diubah menjadi ${status} oleh ${actor.name}`,
      at: new Date().toISOString(),
    })
    appendLog(state, actor, `Mengubah status pesanan ${orderNumber} menjadi ${status}`, 'Pesanan', orderNumber)
    saveState(state)

    if (isPersistedId(order.id)) {
      fireAndForget(
        apiRequest(`/api/admin/orders/${order.id}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ order_status: status, internal_notes: internalNote }),
        }),
        'Gagal memperbarui status pesanan ke server'
      )
    }
    return state
  },

  upsertPaymentMethod(method: PaymentMethod): AdminStoreState {
    const actor = requirePermission('payments.verify')
    const state = loadState()
    const idx = state.paymentMethods.findIndex((m) => String(m.id) === String(method.id))
    if (idx >= 0) state.paymentMethods[idx] = cloneDeep(method)
    else state.paymentMethods.push(cloneDeep(method))
    appendLog(state, actor, `Menyimpan metode pembayaran ${method.name}`, 'Metode Pembayaran', String(method.id))
    saveState(state)

    const endpoint = isPersistedId(method.id)
      ? `/api/admin/payment-methods/${method.id}`
      : '/api/admin/payment-methods'
    const httpMethod = isPersistedId(method.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, { method: httpMethod, body: JSON.stringify(method) }),
      'Gagal menyimpan metode pembayaran ke server'
    )
    return state
  },

  verifyTransaction(transactionId: string, action: 'verified' | 'rejected', reason?: string): AdminStoreState {
    const actor = requirePermission('payments.verify')
    const state = loadState()
    const trx = state.transactions.find((t) => t.transaction_id === transactionId)
    if (!trx) throw new Error('Transaksi tidak ditemukan.')
    if (trx.status === 'verified') throw new Error('Transaksi sudah terverifikasi dan tidak dapat diverifikasi ulang.')
    if (action === 'rejected' && (!reason || !reason.trim())) {
      throw new Error('Alasan penolakan wajib diisi saat menolak bukti pembayaran.')
    }

    const order = state.orders.find((o) => o.order_number === trx.order_number)
    if (order && trx.amount !== order.total_amount) {
      throw new Error('Nominal transaksi tidak sesuai dengan total pesanan.')
    }

    trx.status = action
    trx.verified_by = actor.name
    trx.verified_at = new Date().toISOString()
    trx.rejection_reason = action === 'rejected' ? reason?.trim() : undefined

    if (order) {
      if (action === 'verified') {
        order.payment_status = 'paid'
        order.order_status = 'processing'
        order.status_history.unshift({
          status: 'processing',
          note: `Pembayaran ${trx.transaction_id} diverifikasi oleh ${actor.name}`,
          at: new Date().toISOString(),
        })
      } else {
        order.payment_status = 'rejected'
        order.order_status = 'waiting_payment'
        order.status_history.unshift({
          status: 'waiting_payment',
          note: `Pembayaran ditolak (${reason?.trim()}) oleh ${actor.name}`,
          at: new Date().toISOString(),
        })
      }
    }

    appendLog(
      state,
      actor,
      action === 'verified'
        ? `Memverifikasi pembayaran ${trx.transaction_id} (Rp${trx.amount.toLocaleString('id-ID')})`
        : `Menolak pembayaran ${trx.transaction_id}: ${reason}`,
      'Transaksi',
      trx.transaction_id
    )
    saveState(state)

    if (isPersistedId(trx.id)) {
      fireAndForget(
        apiRequest(`/api/admin/transactions/${trx.id}/verify`, {
          method: 'POST',
          body: JSON.stringify({
            action: action === 'verified' ? 'verify' : 'reject',
            rejection_reason: reason?.trim() || null,
          }),
        }),
        'Gagal mengirim verifikasi pembayaran ke server'
      )
    }
    return state
  },

  upsertAdminUser(user: AdminUserRecord): AdminStoreState {
    const actor = requirePermission('users.manage')
    if (actor.role !== 'super_admin' && user.role === 'super_admin') {
      throw new Error('Hanya Super Admin yang dapat menetapkan role Super Admin.')
    }
    const state = loadState()
    const idx = state.users.findIndex((u) => u.id === user.id)
    if (idx >= 0) state.users[idx] = cloneDeep(user)
    else state.users.push(cloneDeep(user))
    appendLog(state, actor, `Menyimpan akun admin ${user.name}`, 'Admin & Pengguna', user.id)
    saveState(state)

    const endpoint = isPersistedId(user.id) ? `/api/admin/users/${user.id}` : '/api/admin/users'
    const method = isPersistedId(user.id) ? 'PUT' : 'POST'
    fireAndForget(
      apiRequest(endpoint, {
        method,
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          role: user.role,
          is_active: user.is_active,
          ...(method === 'POST' ? { password: 'password123' } : {}),
        }),
      }),
      'Gagal menyimpan data admin ke server'
    )
    return state
  },

  updateStaffPermissions(permissions: AdminPermission[]): AdminStoreState {
    const actor = requirePermission('roles.manage')
    if (actor.role !== 'super_admin') {
      throw new Error('Hanya Super Admin yang dapat mengubah izin role Admin.')
    }
    const state = loadState()
    state.staffPermissions = [...permissions]
    appendLog(state, actor, `Memperbarui daftar permission Admin (${permissions.length} izin)`, 'Roles & Permissions', 'admin')
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/roles/admin/permissions', {
        method: 'PUT',
        body: JSON.stringify({ permissions }),
      }),
      'Gagal memperbarui permission role di server'
    )
    return state
  },

  updateWebsiteSettings(settings: AdminWebsiteSettings): AdminStoreState {
    const actor = requirePermission('settings.view')
    const state = loadState()
    state.settings = cloneDeep(settings)
    appendLog(state, actor, 'Memperbarui pengaturan SEO & Website', 'Pengaturan Website', 'settings')
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/cms/website_settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      }),
      'Gagal menyimpan pengaturan website ke server'
    )
    return state
  },

  markAllNotificationsRead(): AdminStoreState {
    const state = loadState()
    state.notifications.forEach((n) => {
      n.is_read = true
    })
    saveState(state)

    fireAndForget(
      apiRequest('/api/admin/notifications/read-all', { method: 'POST' }),
      'Gagal menandai notifikasi di server'
    )
    return state
  },
}
