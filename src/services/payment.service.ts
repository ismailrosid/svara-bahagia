import { paymentRepository } from '@/repositories/payment.repository'
import type { PaymentMethod, PaymentStatusType, PaymentTransaction } from '@/types/commerce'

export const paymentService = {
  async fetchPaymentMethods(): Promise<PaymentMethod[]> {
    const response = await paymentRepository.getPaymentMethods()
    return response.data.filter((m) => m.is_active)
  },

  async createPayment(orderNumber: string, paymentMethodCode: string): Promise<PaymentTransaction> {
    const response = await paymentRepository.createPayment(orderNumber, paymentMethodCode)
    return response.data
  },

  async fetchPaymentStatus(orderNumber: string): Promise<PaymentTransaction> {
    const response = await paymentRepository.getPaymentStatus(orderNumber)
    return response.data
  },

  async uploadPaymentProof(orderNumber: string, file: File): Promise<PaymentTransaction> {
    const response = await paymentRepository.uploadPaymentProof(orderNumber, file)
    return response.data
  },

  async simulateStatus(orderNumber: string, nextStatus: PaymentStatusType): Promise<PaymentTransaction> {
    const response = await paymentRepository.simulateStatusChange(orderNumber, nextStatus)
    return response.data
  },
}
