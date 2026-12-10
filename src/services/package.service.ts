import { packageRepository } from '@/repositories/package.repository'
import type { EventCategoryRecord, InvitationPackage } from '@/types/commerce'

export const packageService = {
  async fetchActivePackages(): Promise<InvitationPackage[]> {
    const response = await packageRepository.getPackages()
    return response.data.filter((pkg) => pkg.is_active)
  },

  async fetchPackageBySlug(slug: string): Promise<InvitationPackage> {
    const response = await packageRepository.getPackageBySlug(slug)
    return response.data
  },

  async fetchEventCategories(): Promise<EventCategoryRecord[]> {
    const response = await packageRepository.getEventCategories()
    return response.data.filter((c) => c.is_active)
  },
}
