import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface TegelTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    terracotta: string
    mustardYellow: string
    deepTeal: string
    chocolateBrown: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const TEGEL_CONFIG: TegelTemplateConfig = {
  themeId: 8,
  templateName: 'Tegel',
  category: 'Retro',
  style: 'Vintage Geometric Romance',
  mood: ['Artistic', 'Nostalgic', 'Playful', 'Warm', 'Romantic', 'Distinctive'],
  experience: 'A Timeless Celebration of Patterns',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF4E8', // Warm Cream
    secondaryBg: '#F2E7D3', // Aged Cream
    primaryAccent: '#C86446', // Terracotta
    secondaryAccent: '#DFA943', // Mustard Yellow
    supporting: '#1F565E', // Deep Teal
    textPrimary: '#3B2922', // Warm Chocolate Brown
    textSecondary: '#6B5449', // Soft Espresso
    decorativeGold: '#DFA943',
    terracotta: '#C86446',
    mustardYellow: '#DFA943',
    deepTeal: '#1F565E',
    chocolateBrown: '#3B2922',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
