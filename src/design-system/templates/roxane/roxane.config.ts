import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface RoxaneTemplateConfig {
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
    softBeige: string
    deepBurgundy: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const ROXANE_CONFIG: RoxaneTemplateConfig = {
  themeId: 7,
  templateName: 'Roxane',
  category: 'Modern',
  style: 'Contemporary Minimalist Romance',
  mood: ['Modern', 'Confident', 'Romantic', 'Minimalist', 'Sophisticated'],
  experience: 'Modern Love, Bold Expression',
  isPremium: false,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    warmWhite: '#FDFCFA', // Warm White
    primaryBg: '#F6F3EE', // Ivory
    secondaryBg: '#EAE3D8', // Soft Beige
    primaryAccent: '#181716', // Charcoal Black
    secondaryAccent: '#E8D8D5', // Muted Blush
    supporting: '#7D7268', // Warm Taupe
    textPrimary: '#181716', // Charcoal Black
    textSecondary: '#7D7268', // Warm Taupe
    decorativeGold: '#5E232B', // Deep Burgundy accent
    softBeige: '#EAE3D8',
    deepBurgundy: '#5E232B',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
