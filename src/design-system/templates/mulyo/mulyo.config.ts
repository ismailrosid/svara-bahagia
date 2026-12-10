import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface MulyoTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const MULYO_CONFIG: MulyoTemplateConfig = {
  themeId: 167,
  templateName: 'Mulyo',
  category: 'Floral',
  style: 'Traditional Romantic Floral',
  mood: ['Romantic', 'Elegant', 'Warm', 'Nostalgic'],
  experience: 'Immersive Interactive Garden',
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF6EF', // Warm Ivory
    secondaryBg: '#F3ECE0', // Vintage Cream
    primaryAccent: '#7C9070', // Sage Green
    secondaryAccent: '#D8A7B1', // Dusty Pink
    supporting: '#5F6F52', // Muted Olive
    textPrimary: '#3D3028', // Dark Brown
    textSecondary: '#7A6A5C', // Soft Brown
    decorativeGold: '#C5A059', // Antique Gold
  },
  typography: GLOBAL_TYPOGRAPHY,
}
