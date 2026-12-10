import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface AGardenWeKnewConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    mossGreen: string
    terracotta: string
    fadedSage: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const A_GARDEN_WE_KNEW_CONFIG: AGardenWeKnewConfig = {
  themeId: 5,
  templateName: 'A Garden We Knew',
  category: 'Floral',
  style: 'Nostalgic Botanical Garden',
  mood: ['Nostalgic', 'Intimate', 'Romantic', 'Peaceful', 'Dreamy', 'Timeless'],
  experience: 'A Garden of Memories',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#F9F6EE', // Warm Ivory
    secondaryBg: '#F1EBE0', // Antique Cream
    primaryAccent: '#8D9B84', // Faded Sage Green
    secondaryAccent: '#C59B9B', // Dusty Rose
    supporting: '#68735B', // Olive Green
    textPrimary: '#382F27', // Deep Bark
    textSecondary: '#6D5D4E', // Muted Brown
    decorativeGold: '#C28473', // Soft Terracotta
    mossGreen: '#4B5641',
    terracotta: '#C28473',
    fadedSage: '#8D9B84',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
