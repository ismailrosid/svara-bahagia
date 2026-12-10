import type {
  ApiResponse,
  PaymentMethod,
  PaymentProofRecord,
  PaymentStatusType,
  PaymentTransaction,
} from '@/types/commerce'
import { MOCK_PAYMENT_METHODS } from '@/mocks/commerceMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import { orderRepository } from './order.repository'

const PAYMENTS_STORAGE_KEY = 'svara_bahagia_mock_payments'

function loadStoredPayments(): Record<string, PaymentTransaction> {
  try {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, PaymentTransaction>) : {}
  } catch {
    return {}
  }
}

function saveStoredPayments(payments: Record<string, PaymentTransaction>) {
  try {
    localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(payments))
  } catch {
    // ignore storage quota errors
  }
}

export interface PaymentRepository {
  getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>>
  createPayment(orderNumber: string, paymentMethodCode: string): Promise<ApiResponse<PaymentTransaction>>
  getPaymentStatus(orderNumber: string): Promise<ApiResponse<PaymentTransaction>>
  uploadPaymentProof(
    orderNumber: string,
    file: File
  ): Promise<ApiResponse<PaymentTransaction>>
  simulateStatusChange(
    orderNumber: string,
    nextStatus: PaymentStatusType
  ): Promise<ApiResponse<PaymentTransaction>>
}

class LaravelPaymentRepository implements PaymentRepository {
  async getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>> {
    return apiRequest<ApiResponse<PaymentMethod[]>>('/api/public/payment-methods')
  }

  async createPayment(
    orderNumber: string,
    paymentMethodCode: string
  ): Promise<ApiResponse<PaymentTransaction>> {
    return apiRequest<ApiResponse<PaymentTransaction>>(
      `/api/public/orders/${encodeURIComponent(orderNumber)}/payments`,
      {
        method: 'POST',
        body: JSON.stringify({ payment_method_code: paymentMethodCode }),
      }
    )
  }

  async getPaymentStatus(orderNumber: string): Promise<ApiResponse<PaymentTransaction>> {
    return apiRequest<ApiResponse<PaymentTransaction>>(
      `/api/public/orders/${encodeURIComponent(orderNumber)}/payment-status`
    )
  }

  async uploadPaymentProof(
    orderNumber: string,
    file: File
  ): Promise<ApiResponse<PaymentTransaction>> {
    const formData = new FormData()
    formData.append('proof_file', file)
    const response = await fetch(
      `${apiConfig.baseUrl}/api/public/orders/${encodeURIComponent(orderNumber)}/payment-proof`,
      {
        method: 'POST',
        body: formData,
      }
    )
    if (!response.ok) {
      throw new Error('Gagal mengunggah bukti pembayaran.')
    }
    return response.json() as Promise<ApiResponse<PaymentTransaction>>
  }

  async simulateStatusChange(): Promise<ApiResponse<PaymentTransaction>> {
    throw new Error('Simulasi status hanya tersedia pada mode mock frontend.')
  }
}

class MockPaymentRepository implements PaymentRepository {
  async getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>> {
    await simulateNetworkDelay(300)
    const active = MOCK_PAYMENT_METHODS
      .filter((m) => m.is_active)
      .sort((a, b) => a.sort_order - b.sort_order)
    return {
      success: true,
      data: active,
    }
  }

  async createPayment(
    orderNumber: string,
    paymentMethodCode: string
  ): Promise<ApiResponse<PaymentTransaction>> {
    await simulateNetworkDelay(360)
    const orderRes = await orderRepository.getOrderByNumber(orderNumber)
    const order = orderRes.data
    const method = MOCK_PAYMENT_METHODS.find(
      (m) => m.code === paymentMethodCode && m.is_active && m.is_available !== false
    )

    if (!method) {
      throw new Error('Metode pembayaran tidak tersedia.')
    }

    const now = new Date()
    const expiredAt = new Date(now.getTime() + 24 * 60 * 60 * 1000)

    const tx: PaymentTransaction = {
      id: `PAY-${Date.now()}`,
      order_id: order.id,
      order_number: order.order_number,
      payment_method: method,
      provider: method.provider,
      provider_transaction_id: `SIM-${method.provider.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: order.total_amount,
      payment_status: 'waiting_for_payment',
      payment_reference: `SB-REF-${order.order_number}`,
      qris_payload:
        method.category === 'qris'
          ? `00020101021226590016ID.CO.SVARABAHAGIA520489995303360540${order.total_amount}5802ID5913SVARA BAHAGIA6007JAKARTA62150511${order.order_number}6304ABCD`
          : undefined,
      is_simulation: true,
      proof: null,
      paid_at: null,
      expired_at: expiredAt.toISOString(),
      created_at: now.toISOString(),
    }

    const all = loadStoredPayments()
    all[orderNumber] = tx
    saveStoredPayments(all)

    return {
      success: true,
      data: tx,
      message: 'Transaksi simulasi berhasil dibuat.',
    }
  }

  async getPaymentStatus(orderNumber: string): Promise<ApiResponse<PaymentTransaction>> {
    await simulateNetworkDelay(220)
    const all = loadStoredPayments()
    const tx = all[orderNumber]
    if (!tx) {
      throw new Error('Data pembayaran tidak ditemukan.')
    }
    return {
      success: true,
      data: tx,
    }
  }

  async uploadPaymentProof(
    orderNumber: string,
    file: File
  ): Promise<ApiResponse<PaymentTransaction>> {
    await simulateNetworkDelay(420)
    const all = loadStoredPayments()
    const tx = all[orderNumber]
    if (!tx) {
      throw new Error('Transaksi pembayaran tidak ditemukan.')
    }

    const proof: PaymentProofRecord = {
      id: `PRF-${Date.now()}`,
      payment_id: tx.id,
      file_name: file.name,
      file_size: file.size,
      mime_type: file.type,
      verification_status: 'pending_review',
      uploaded_at: new Date().toISOString(),
    }

    tx.proof = proof
    tx.payment_status = 'pending'
    all[orderNumber] = tx
    saveStoredPayments(all)

    return {
      success: true,
      data: tx,
      message: 'Bukti pembayaran berhasil diunggah (Simulasi).',
    }
  }

  async simulateStatusChange(
    orderNumber: string,
    nextStatus: PaymentStatusType
  ): Promise<ApiResponse<PaymentTransaction>> {
    await simulateNetworkDelay(280)
    const all = loadStoredPayments()
    const tx = all[orderNumber]
    if (!tx) {
      throw new Error('Transaksi pembayaran tidak ditemukan.')
    }

    tx.payment_status = nextStatus
    if (nextStatus === 'paid') {
      tx.paid_at = new Date().toISOString()
      if (tx.proof) {
        tx.proof.verification_status = 'verified'
      }
    }
    all[orderNumber] = tx
    saveStoredPayments(all)

    return {
      success: true,
      data: tx,
    }
  }
}

export const paymentRepository: PaymentRepository = apiConfig.useMock
  ? new MockPaymentRepository()
  : new LaravelPaymentRepository()
