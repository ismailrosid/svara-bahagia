import type { ApiResponse, EventCategoryRecord, InvitationPackage } from '@/types/commerce'
import { MOCK_EVENT_CATEGORIES } from '@/mocks/commerceMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import { adminService } from '@/services/admin.service'

export interface PackageRepository {
  getPackages(): Promise<ApiResponse<InvitationPackage[]>>
  getPackageBySlug(slug: string): Promise<ApiResponse<InvitationPackage>>
  getEventCategories(): Promise<ApiResponse<EventCategoryRecord[]>>
}

class LaravelPackageRepository implements PackageRepository {
  async getPackages(): Promise<ApiResponse<InvitationPackage[]>> {
    return apiRequest<ApiResponse<InvitationPackage[]>>('/api/public/packages')
  }

  async getPackageBySlug(slug: string): Promise<ApiResponse<InvitationPackage>> {
    return apiRequest<ApiResponse<InvitationPackage>>(`/api/public/packages/${encodeURIComponent(slug)}`)
  }

  async getEventCategories(): Promise<ApiResponse<EventCategoryRecord[]>> {
    return apiRequest<ApiResponse<EventCategoryRecord[]>>('/api/public/event-categories')
  }
}

class MockPackageRepository implements PackageRepository {
  async getPackages(): Promise<ApiResponse<InvitationPackage[]>> {
    await simulateNetworkDelay(220)
    const source = adminService.getState().packages
    const activeSorted = source
      .filter((pkg) => pkg.is_active)
      .sort((a, b) => a.sort_order - b.sort_order)
    return {
      success: true,
      data: activeSorted,
    }
  }

  async getPackageBySlug(slug: string): Promise<ApiResponse<InvitationPackage>> {
    await simulateNetworkDelay(180)
    const source = adminService.getState().packages
    const found = source.find((pkg) => pkg.slug === slug && pkg.is_active)
    if (!found) {
      throw new Error('Paket undangan tidak ditemukan atau sudah tidak aktif.')
    }
    return {
      success: true,
      data: found,
    }
  }

  async getEventCategories(): Promise<ApiResponse<EventCategoryRecord[]>> {
    await simulateNetworkDelay(220)
    return {
      success: true,
      data: MOCK_EVENT_CATEGORIES.filter((c) => c.is_active).sort((a, b) => a.sort_order - b.sort_order),
    }
  }
}

export const packageRepository: PackageRepository = apiConfig.useMock
  ? new MockPackageRepository()
  : new LaravelPackageRepository()
