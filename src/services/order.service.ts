import { orderRepository } from '@/repositories/order.repository'
import type { CreateOrderPayload, OrderRecord } from '@/types/commerce'

export const orderService = {
  async submitOrder(payload: CreateOrderPayload): Promise<OrderRecord> {
    const response = await orderRepository.createOrder(payload)
    return response.data
  },

  async fetchOrder(orderNumber: string): Promise<OrderRecord> {
    const response = await orderRepository.getOrderByNumber(orderNumber)
    return response.data
  },
}
