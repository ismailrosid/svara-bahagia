import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface WhisperingDawnTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    dawnIvory: string
    warmChampagne: string
    palePeach: string
    dustyBlush: string
    softSage: string
    mistyGreen: string
    warmTaupe: string
    deepOlive: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const WHISPERING_DAWN_CONFIG: WhisperingDawnTemplateConfig = {
  themeId: 14,
  templateName: 'Whispering Dawn',
  category: 'Floral',
  style: 'Ethereal Sunrise Garden',
  mood: ['Ethereal', 'Soft', 'Intimate', 'Elegant', 'Cinematic', 'Romantic'],
  experience: 'Where the First Light Whispers a Promise of Forever',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF6EF', // Dawn Ivory
    secondaryBg: '#E9D7B9', // Warm Champagne
    primaryAccent: '#EBC9B8', // Pale Peach
    secondaryAccent: '#D9AFA8', // Dusty Blush
    supporting: '#A7B19A', // Soft Sage
    textPrimary: '#59634F', // Deep Olive
    textSecondary: '#A39383', // Warm Taupe
    decorativeGold: '#E9D7B9',
    dawnIvory: '#FAF6EF',
    warmChampagne: '#E9D7B9',
    palePeach: '#EBC9B8',
    dustyBlush: '#D9AFA8',
    softSage: '#A7B19A',
    mistyGreen: '#C7CEBC',
    warmTaupe: '#A39383',
    deepOlive: '#59634F',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
