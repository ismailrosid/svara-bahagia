import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface RupaBaliTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    stoneGrey: string
    earthyBrown: string
    terracotta: string
    forestGreen: string
    tropicalLeaf: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const RUPA_BALI_CONFIG: RupaBaliTemplateConfig = {
  themeId: 10,
  templateName: 'Rupa Bali',
  category: 'Culture',
  style: 'Contemporary Balinese Elegance',
  mood: ['Elegant', 'Sacred & Respectful', 'Artistic', 'Luxurious', 'Tropical', 'Warm', 'Timeless'],
  experience: 'A Celebration of Island Heritage',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF6EE', // Warm Ivory
    secondaryBg: '#EFE9DD', // Soft Sandstone
    primaryAccent: '#C49A45', // Muted Gold (restrained)
    secondaryAccent: '#B85A3A', // Balinese Terracotta
    supporting: '#4F7254', // Tropical Leaf Green
    textPrimary: '#23201D', // Deep Charcoal
    textSecondary: '#6F6B64', // Natural Stone Grey
    decorativeGold: '#C49A45',
    stoneGrey: '#6F6B64',
    earthyBrown: '#5C4636',
    terracotta: '#B85A3A',
    forestGreen: '#22382B',
    tropicalLeaf: '#4F7254',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
