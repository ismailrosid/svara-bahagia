import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface GardenJamConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    butterYellow: string
    softCoral: string
    leafGreen: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const GARDEN_JAM_CONFIG: GardenJamConfig = {
  themeId: 4,
  templateName: 'Garden Jam',
  category: 'Floral',
  style: 'Whimsical Botanical',
  mood: ['Joyful', 'Playful', 'Romantic', 'Fresh', 'Dreamy'],
  experience: 'Interactive Enchanted Garden',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FBF9F2', // Warm Cream
    secondaryBg: '#F2F5EC', // Soft Meadow Mist
    primaryAccent: '#8DAE78', // Soft Leaf Green
    secondaryAccent: '#E0A3B0', // Dusty Pink
    supporting: '#789268', // Sage Green
    textPrimary: '#213526', // Deep Forest Green
    textSecondary: '#556B58', // Soft Moss
    decorativeGold: '#F4D37E', // Butter Yellow
    butterYellow: '#F4D37E',
    softCoral: '#F09E8C',
    leafGreen: '#8DAE78',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
