import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface SeomraTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    warmWhite: string
    ivory: string
    softBeige: string
    warmTaupe: string
    charcoal: string
    deepBlack: string
    mutedBrown: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const SEOMRA_CONFIG: SeomraTemplateConfig = {
  themeId: 13,
  templateName: 'Seomra',
  category: 'Modern',
  style: 'Contemporary Minimalist Editorial Romance',
  mood: ['Modern', 'Sophisticated', 'Clean', 'Artistic', 'Minimalist', 'Romantic'],
  experience: 'A Modern Space for Two Stories to Become One',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#F8F7F3', // Warm White
    secondaryBg: '#F1EEE7', // Ivory
    primaryAccent: '#A99B8B', // Warm Taupe
    secondaryAccent: '#DED7CC', // Soft Beige
    supporting: '#75685D', // Muted Brown
    textPrimary: '#171717', // Deep Black
    textSecondary: '#75685D', // Muted Brown
    decorativeGold: '#A99B8B',
    warmWhite: '#F8F7F3',
    ivory: '#F1EEE7',
    softBeige: '#DED7CC',
    warmTaupe: '#A99B8B',
    charcoal: '#292929',
    deepBlack: '#171717',
    mutedBrown: '#75685D',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
