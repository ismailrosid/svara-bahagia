export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PackageFeature {
  id: number | string
  key: string
  label: string
  description?: string
  is_highlighted?: boolean
  sort_order: number
}

export interface InvitationPackage {
  id: number | string
  name: string
  slug: string
  description: string
  price: number
  discounted_price: number | null
  discount_percentage: number | null
  thumbnail: string | null
  category: string
  accent_color: string
  features: PackageFeature[]
  is_popular: boolean
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface EventCategoryRecord {
  id: number | string
  name: string
  slug: string
  description?: string
  is_active: boolean
  sort_order: number
}

export type PaymentCategory = 'bank_transfer' | 'qris' | 'e_wallet' | 'payment_gateway'
export type PaymentProvider = 'manual' | 'midtrans' | 'xendit'

export type PaymentStatusType =
  | 'pending'
  | 'waiting_for_payment'
  | 'paid'
  | 'failed'
  | 'expired'
  | 'cancelled'
  | 'refunded'

export interface PaymentMethod {
  id: number | string
  name: string
  code: string
  category: PaymentCategory
  description: string
  logo: string | null
  badge_text?: string
  instructions: string[]
  account_name?: string
  account_number?: string
  admin_fee: number
  is_active: boolean
  is_available?: boolean
  provider: PaymentProvider
  sort_order: number
}

export interface CustomerInfo {
  full_name: string
  whatsapp: string
  email: string
}

export interface EventOrderInfo {
  event_category_id: number | string
  event_category_name: string
  event_name: string
  event_date: string
  event_location: string
  notes: string
}

export interface CreateOrderPayload {
  package_slug: string
  customer: CustomerInfo
  event: EventOrderInfo
  payment_method_code: string
}

export interface OrderRecord {
  id: number | string
  order_number: string
  customer: CustomerInfo
  package: InvitationPackage
  event_category_id: number | string
  event_category_name: string
  event_name: string
  event_date: string
  event_location: string
  notes: string
  subtotal: number
  discount_amount: number
  admin_fee: number
  total_amount: number
  order_status: 'draft' | 'awaiting_payment' | 'processing' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface PaymentProofRecord {
  id: number | string
  payment_id: number | string
  file_name: string
  file_size: number
  mime_type: string
  preview_url?: string
  verification_status: 'pending_review' | 'verified' | 'rejected'
  uploaded_at: string
}

export interface PaymentTransaction {
  id: number | string
  order_id: number | string
  order_number: string
  payment_method: PaymentMethod
  provider: PaymentProvider
  provider_transaction_id: string
  amount: number
  payment_status: PaymentStatusType
  payment_reference: string
  qris_payload?: string
  is_simulation: boolean
  proof?: PaymentProofRecord | null
  paid_at: string | null
  expired_at: string | null
  created_at: string
}
