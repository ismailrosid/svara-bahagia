export type AdminRoleSlug = 'super_admin' | 'admin'

export type AdminPermission =
  | 'dashboard.view'
  | 'homepage.manage'
  | 'about.manage'
  | 'services.manage'
  | 'packages.manage'
  | 'portfolio.manage'
  | 'testimonials.manage'
  | 'faq.manage'
  | 'categories.manage'
  | 'templates.manage'
  | 'templates.view'
  | 'templates.create'
  | 'templates.update'
  | 'templates.delete'
  | 'templates.screenshot'
  | 'templates.publish'
  | 'templates.manage_assets'
  | 'invitations.view'
  | 'orders.view'
  | 'orders.manage'
  | 'payments.view'
  | 'payments.verify'
  | 'contact.manage'
  | 'settings.view'
  | 'users.manage'
  | 'roles.manage'
  | 'activity_logs.view'

export type AdminSectionKey =
  | 'dashboard'
  | 'homepage'
  | 'about'
  | 'services'
  | 'packages'
  | 'portfolio'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'footer'
  | 'categories'
  | 'templates'
  | 'template-studio'
  | 'invitations'
  | 'orders'
  | 'payment-methods'
  | 'transactions'
  | 'users'
  | 'roles'
  | 'settings'
  | 'activity-logs'

export interface AdminUserRecord {
  id: string
  name: string
  email: string
  role: AdminRoleSlug
  is_active: boolean
  avatar_initials: string
  last_login_at: string
  created_at: string
}

export interface AdminSession {
  user: AdminUserRecord
  permissions: AdminPermission[]
  token: string
}

export interface AdminHomepageContent {
  hero_eyebrow: string
  hero_headline: string
  hero_highlight: string
  hero_description: string
  hero_primary_cta_label: string
  hero_primary_cta_url: string
  hero_secondary_cta_label: string
  hero_secondary_cta_url: string
  hero_image_alt: string
  promo_active: boolean
  promo_title: string
  promo_description: string
  promo_cta_label: string
  highlights: { id: string; text: string; is_active: boolean }[]
}

export interface AdminAboutContent {
  title: string
  tagline: string
  description: string
  story: string
  vision: string
  mission: string
  cta_label: string
}

export interface AdminServiceRecord {
  id: string
  name: string
  slug: string
  description: string
  icon_name: string
  features: string[]
  sort_order: number
  is_featured: boolean
  status: 'published' | 'draft'
}

export interface AdminPortfolioRecord {
  id: string
  title: string
  category: string
  thumbnail_url: string
  description: string
  preview_url: string
  is_featured: boolean
  sort_order: number
  status: 'published' | 'draft'
}

export interface AdminTestimonialRecord {
  id: string
  customer_name: string
  event_label: string
  quote: string
  rating: number
  date_label: string
  is_published: boolean
  sort_order: number
}

export interface AdminFaqRecord {
  id: string
  question: string
  answer: string
  category: string
  sort_order: number
  is_published: boolean
}

export interface AdminContactFooterContent {
  whatsapp: string
  email: string
  address: string
  instagram: string
  tiktok: string
  facebook: string
  footer_description: string
  copyright_text: string
}

export interface AdminTemplateRecord {
  id: string
  name: string
  slug: string
  category: string
  preview_url: string
  description: string
  tier: 'free' | 'premium'
  badge: string
  is_featured: boolean
  sort_order: number
  status: 'published' | 'draft'
}

export interface AdminCustomerInvitationRecord {
  id: string
  owner_name: string
  category: string
  template_name: string
  url: string
  created_at: string
  expires_at: string
  status: 'active' | 'draft' | 'expired'
}

export type AdminOrderStatus =
  | 'pending'
  | 'waiting_payment'
  | 'processing'
  | 'completed'
  | 'cancelled'
  | 'expired'

export interface AdminOrderRecord {
  id?: string
  order_number: string
  customer_name: string
  customer_email: string
  customer_whatsapp: string
  package_name: string
  template_name: string
  original_price: number
  discount_amount: number
  total_amount: number
  payment_method_name: string
  order_status: AdminOrderStatus
  payment_status: 'unpaid' | 'pending_verification' | 'paid' | 'rejected'
  internal_notes: string
  created_at: string
  status_history: { status: string; note: string; at: string }[]
}

export interface AdminTransactionRecord {
  id?: string
  transaction_id: string
  order_number: string
  customer_name: string
  method_name: string
  method_snapshot: string
  amount: number
  proof_url: string
  uploaded_at: string
  status: 'pending_verification' | 'verified' | 'rejected'
  rejection_reason?: string
  verified_by?: string
  verified_at?: string
}

export interface AdminActivityLog {
  id: string
  actor_name: string
  actor_role: AdminRoleSlug
  activity: string
  module: string
  record_id: string
  timestamp: string
}

export interface AdminNotificationItem {
  id: string
  title: string
  description: string
  type: 'order' | 'payment' | 'system'
  is_read: boolean
  created_at: string
}

export interface AdminWebsiteSettings {
  site_title: string
  site_tagline: string
  meta_description: string
  meta_keywords: string
  maintenance_mode: boolean
}
