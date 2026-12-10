export type TemplateStatus = 'draft' | 'published' | 'archived'
export type TemplateTier = 'free' | 'premium'
export type ScreenshotViewport = 'mobile' | 'mobile_large' | 'tablet' | 'desktop'
export type ScreenshotMode = 'viewport' | 'full_page'
export type TemplateAssetType = 'original_screenshot' | 'edited_screenshot' | 'catalogue_thumbnail'
export type DeviceFrameStyle = 'none' | 'smartphone' | 'rounded_smartphone'

export interface TemplateRegistryItem {
  key: string
  label: string
  category: string
}

export interface TemplateAsset {
  id: number
  template_id: number
  asset_type: TemplateAssetType
  file_path: string
  url: string
  mime_type: string
  file_size: number
  width: number
  height: number
  viewport: string | null
  is_primary: boolean
  created_at: string
}

export interface ScreenshotJob {
  id: number
  template_id: number
  viewport: ScreenshotViewport
  screenshot_mode: ScreenshotMode
  status: 'pending' | 'processing' | 'completed' | 'failed'
  error_message: string | null
  result_asset_id: number | null
  result_asset?: TemplateAsset | null
  started_at: string | null
  completed_at: string | null
  created_at: string
}

export interface TemplateStudioItem {
  id: number
  category_id: number | null
  name: string
  slug: string
  category: string
  registry_key: string
  description: string | null
  template_type: TemplateTier
  tier: TemplateTier
  price: number
  badge: string | null
  is_featured: boolean
  sort_order: number
  status: TemplateStatus
  preview_url: string
  thumbnail: string | null
  catalogue_thumbnail_url: string | null
  last_screenshot_at: string | null
  published_at: string | null
  updated_at: string | null
  assets: TemplateAsset[]
  screenshot_jobs?: ScreenshotJob[]
}

export interface TemplateFormPayload {
  name: string
  slug?: string
  category: string
  registry_key: string
  description?: string
  template_type: TemplateTier
  price?: number
  badge?: string
  is_featured: boolean
  sort_order: number
  status: TemplateStatus
}

export interface ScreenshotOptions {
  viewport: ScreenshotViewport
  screenshot_mode: ScreenshotMode
  scroll_y?: number
  open_cover?: boolean
}
