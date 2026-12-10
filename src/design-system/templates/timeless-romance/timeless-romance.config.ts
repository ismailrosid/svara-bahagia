import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface TimelessRomanceConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const TIMELESS_ROMANCE_CONFIG: TimelessRomanceConfig = {
  themeId: 2,
  templateName: 'Timeless Romance',
  category: 'Floral',
  style: 'Contemporary Romantic Floral',
  mood: ['Intimate', 'Elegant', 'Refined', 'Dreamy', 'Timeless'],
  experience: 'Cinematic Romantic Editorial',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FBF8F4', // Soft Ivory
    secondaryBg: '#F6EFE8', // Warm Champagne
    primaryAccent: '#C9969D', // Dusty Rose
    secondaryAccent: '#F1E2DF', // Muted Blush
    supporting: '#869482', // Muted Sage
    textPrimary: '#342622', // Deep Cocoa
    textSecondary: '#8A7872', // Soft Taupe
    decorativeGold: '#C8B098', // Champagne Taupe
  },
  typography: GLOBAL_TYPOGRAPHY,
}
