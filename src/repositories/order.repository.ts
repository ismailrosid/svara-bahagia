import type { ApiResponse, CreateOrderPayload, OrderRecord } from '@/types/commerce'
import { MOCK_PACKAGES, MOCK_PAYMENT_METHODS } from '@/mocks/commerceMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import { getEffectivePrice } from '@/utils/formatters'

const ORDERS_STORAGE_KEY = 'svara_bahagia_mock_orders'

function loadStoredOrders(): Record<string, OrderRecord> {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, OrderRecord>) : {}
  } catch {
    return {}
  }
}

function saveStoredOrders(orders: Record<string, OrderRecord>) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  } catch {
    // ignore quota errors
  }
}

export interface OrderRepository {
  createOrder(payload: CreateOrderPayload): Promise<ApiResponse<OrderRecord>>
  getOrderByNumber(orderNumber: string): Promise<ApiResponse<OrderRecord>>
}

class LaravelOrderRepository implements OrderRepository {
  async createOrder(payload: CreateOrderPayload): Promise<ApiResponse<OrderRecord>> {
    return apiRequest<ApiResponse<OrderRecord>>('/api/public/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  async getOrderByNumber(orderNumber: string): Promise<ApiResponse<OrderRecord>> {
    return apiRequest<ApiResponse<OrderRecord>>(
      `/api/public/orders/${encodeURIComponent(orderNumber)}`
    )
  }
}

class MockOrderRepository implements OrderRepository {
  async createOrder(payload: CreateOrderPayload): Promise<ApiResponse<OrderRecord>> {
    await simulateNetworkDelay(400)
    const pkg = MOCK_PACKAGES.find((p) => p.slug === payload.package_slug && p.is_active)
    if (!pkg) {
      throw new Error('Paket yang dipilih tidak ditemukan.')
    }

    const method = MOCK_PAYMENT_METHODS.find(
      (m) => m.code === payload.payment_method_code && m.is_active && m.is_available !== false
    )
    if (!method) {
      throw new Error('Metode pembayaran yang dipilih tidak tersedia.')
    }

    const effectivePrice = getEffectivePrice(pkg.price, pkg.discounted_price)
    const discountAmount = Math.max(0, pkg.price - effectivePrice)
    const adminFee = Math.max(0, method.admin_fee)
    const totalAmount = effectivePrice + adminFee

    const now = new Date()
    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const orderNumber = `SB-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${randomSuffix}`

    const record: OrderRecord = {
      id: Date.now(),
      order_number: orderNumber,
      customer: { ...payload.customer },
      package: pkg,
      event_category_id: payload.event.event_category_id,
      event_category_name: payload.event.event_category_name,
      event_name: payload.event.event_name,
      event_date: payload.event.event_date,
      event_location: payload.event.event_location,
      notes: payload.event.notes,
      subtotal: pkg.price,
      discount_amount: discountAmount,
      admin_fee: adminFee,
      total_amount: totalAmount,
      order_status: 'awaiting_payment',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    }

    const all = loadStoredOrders()
    all[orderNumber] = record
    saveStoredOrders(all)

    return {
      success: true,
      data: record,
      message: 'Pesanan berhasil dibuat.',
    }
  }

  async getOrderByNumber(orderNumber: string): Promise<ApiResponse<OrderRecord>> {
    await simulateNetworkDelay(240)
    const all = loadStoredOrders()
    const found = all[orderNumber]
    if (!found) {
      throw new Error(`Pesanan ${orderNumber} tidak ditemukan.`)
    }
    return {
      success: true,
      data: found,
    }
  }
}

export const orderRepository: OrderRepository = apiConfig.useMock
  ? new MockOrderRepository()
  : new LaravelOrderRepository()
