import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface BolonTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    deepMaroon: string
    woodBrown: string
    charcoalBlack: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const BOLON_CONFIG: BolonTemplateConfig = {
  themeId: 6,
  templateName: 'Bolon 2',
  category: 'Culture',
  style: 'Modern Batak Heritage',
  mood: ['Cultural', 'Elegant', 'Authentic', 'Warm', 'Meaningful', 'Celebratory'],
  experience: 'A Celebration of Cultural Identity',
  isPremium: false,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF6EE', // Warm Ivory
    secondaryBg: '#F2EAD9', // Cream
    primaryAccent: '#7A1E24', // Deep Red / Maroon
    secondaryAccent: '#C49A45', // Muted Gold
    supporting: '#5C4033', // Natural Wood Brown
    textPrimary: '#1C1917', // Charcoal Black
    textSecondary: '#5C4033', // Wood Brown
    decorativeGold: '#C49A45',
    deepMaroon: '#7A1E24',
    woodBrown: '#5C4033',
    charcoalBlack: '#1C1917',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
