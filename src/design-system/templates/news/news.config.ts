import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface NewsTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    paperBg: string
    burgundyAccent: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const NEWS_CONFIG: NewsTemplateConfig = {
  themeId: 3,
  templateName: 'News',
  category: 'Floral',
  style: 'Editorial Floral',
  mood: ['Modern', 'Artistic', 'Playful', 'Elegant', 'Romantic'],
  experience: 'Interactive Wedding Magazine',
  isPremium: false,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    paperBg: '#FAF8F5', // Warm Paper White
    primaryBg: '#F3EFEA', // Soft Ivory
    secondaryBg: '#FAF8F5',
    primaryAccent: '#C78D94', // Dusty Rose
    secondaryAccent: '#7F8E7B', // Muted Sage
    supporting: '#4A4643', // Soft Charcoal
    textPrimary: '#1A1817', // Deep Black
    textSecondary: '#4A4643', // Soft Charcoal
    decorativeGold: '#6E353B', // Muted Burgundy
    burgundyAccent: '#6E353B',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
