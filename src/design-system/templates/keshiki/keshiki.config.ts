import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface KeshikiTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    ricePaper: string
    softBeige: string
    mossGreen: string
    cherryBlossom: string
    dustyPink: string
    terracotta: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const KESHIKI_CONFIG: KeshikiTemplateConfig = {
  themeId: 11,
  templateName: 'Keshiki',
  category: 'Floral',
  style: 'Japanese Scenic Romance',
  mood: ['Serene', 'Romantic', 'Poetic', 'Delicate', 'Peaceful', 'Artistic', 'Timeless'],
  experience: 'A Beautiful Moment in Nature',
  isPremium: false,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FBF8F1', // Rice Paper Cream
    secondaryBg: '#F4EFE4', // Warm Ivory
    primaryAccent: '#E8B7BE', // Muted Cherry Blossom Pink
    secondaryAccent: '#8FA189', // Muted Sage
    supporting: '#53654C', // Moss Green
    textPrimary: '#2B2927', // Deep Charcoal
    textSecondary: '#736D65', // Soft Stone
    decorativeGold: '#B77363', // Soft Terracotta
    ricePaper: '#FBF8F1',
    softBeige: '#E7DFD1',
    mossGreen: '#53654C',
    cherryBlossom: '#E8B7BE',
    dustyPink: '#C98C96',
    terracotta: '#B77363',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
