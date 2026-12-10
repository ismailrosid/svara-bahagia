import { apiRequest } from '@/services/apiClient'
import type {
  ScreenshotJob,
  ScreenshotOptions,
  TemplateAsset,
  TemplateAssetType,
  TemplateFormPayload,
  TemplateRegistryItem,
  TemplateStudioItem,
} from '@/types/templateStudio'

interface ApiEnvelope<T> {
  success: boolean
  message?: string
  data: T
  used_keys?: string[]
  meta?: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export const templateStudioService = {
  async getRegistry(): Promise<TemplateRegistryItem[]> {
    const res = await apiRequest<ApiEnvelope<TemplateRegistryItem[]>>('/api/admin/templates/registry')
    return res.data
  },

  async getRegistryWithUsed(): Promise<{ items: TemplateRegistryItem[]; usedKeys: string[] }> {
    const res = await apiRequest<ApiEnvelope<TemplateRegistryItem[]>>('/api/admin/templates/registry')
    return { items: res.data, usedKeys: res.used_keys || [] }
  },

  async listTemplates(params: {
    search?: string
    category?: string
    status?: string
    template_type?: string
    sort_by?: string
    sort_dir?: 'asc' | 'desc'
    page?: number
    per_page?: number
  }): Promise<{ items: TemplateStudioItem[]; meta: NonNullable<ApiEnvelope<unknown>['meta']> }> {
    const qs = new URLSearchParams()
    if (params.search) qs.set('search', params.search)
    if (params.category && params.category !== 'all') qs.set('category', params.category)
    if (params.status && params.status !== 'all') qs.set('status', params.status)
    if (params.template_type && params.template_type !== 'all') qs.set('template_type', params.template_type)
    if (params.sort_by) qs.set('sort_by', params.sort_by)
    if (params.sort_dir) qs.set('sort_dir', params.sort_dir)
    if (params.page) qs.set('page', String(params.page))
    if (params.per_page) qs.set('per_page', String(params.per_page))

    const res = await apiRequest<ApiEnvelope<TemplateStudioItem[]>>(`/api/admin/templates?${qs.toString()}`)
    return {
      items: res.data,
      meta: res.meta || { current_page: 1, last_page: 1, per_page: 12, total: res.data.length },
    }
  },

  async getTemplate(id: number): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>(`/api/admin/templates/${id}`)
    return res.data
  },

  async createTemplate(payload: TemplateFormPayload): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>('/api/admin/templates', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return res.data
  },

  async updateTemplate(id: number, payload: TemplateFormPayload): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>(`/api/admin/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
    return res.data
  },

  async deleteTemplate(id: number): Promise<void> {
    await apiRequest(`/api/admin/templates/${id}`, { method: 'DELETE' })
  },

  async publishTemplate(id: number): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>(`/api/admin/templates/${id}/publish`, {
      method: 'POST',
    })
    return res.data
  },

  async archiveTemplate(id: number): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>(`/api/admin/templates/${id}/archive`, {
      method: 'POST',
    })
    return res.data
  },

  async captureScreenshot(id: number, options: ScreenshotOptions): Promise<ScreenshotJob> {
    const res = await apiRequest<ApiEnvelope<ScreenshotJob>>(`/api/admin/templates/${id}/screenshots`, {
      method: 'POST',
      body: JSON.stringify(options),
    })
    return res.data
  },

  async getScreenshotJob(jobId: number): Promise<ScreenshotJob> {
    const res = await apiRequest<ApiEnvelope<ScreenshotJob>>(
      `/api/admin/template-screenshot-jobs/${jobId}`
    )
    return res.data
  },

  async uploadAsset(
    templateId: number,
    file: File,
    assetType: TemplateAssetType,
    viewport?: string,
    isPrimary = true
  ): Promise<TemplateAsset> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('asset_type', assetType)
    if (viewport) formData.append('viewport', viewport)
    formData.append('is_primary', isPrimary ? '1' : '0')

    const res = await apiRequest<ApiEnvelope<TemplateAsset>>(
      `/api/admin/templates/${templateId}/assets/upload`,
      {
        method: 'POST',
        body: formData,
      }
    )
    return res.data
  },

  async setPrimaryAsset(templateId: number, assetId: number): Promise<TemplateStudioItem> {
    const res = await apiRequest<ApiEnvelope<TemplateStudioItem>>(
      `/api/admin/templates/${templateId}/assets/${assetId}/set-primary`,
      { method: 'POST' }
    )
    return res.data
  },

  async deleteAsset(templateId: number, assetId: number): Promise<void> {
    await apiRequest(`/api/admin/templates/${templateId}/assets/${assetId}`, { method: 'DELETE' })
  },
}
