import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface LettersBloomTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    blushPink: string
    dustyRose: string
    mutedSage: string
    warmTaupe: string
    burgundy: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const LETTERS_BLOOM_CONFIG: LettersBloomTemplateConfig = {
  themeId: 12,
  templateName: 'Letters in Bloom',
  category: 'Modern',
  style: 'Romantic Typography & Floral Editorial',
  mood: ['Romantic', 'Intimate', 'Expressive', 'Elegant', 'Dreamy', 'Contemporary', 'Artistic'],
  experience: 'Love Written in Every Bloom',
  isPremium: true,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    primaryBg: '#FAF6F0', // Warm Ivory
    secondaryBg: '#F4ECE3', // Soft Cream
    primaryAccent: '#C98C96', // Dusty Rose
    secondaryAccent: '#8FA08B', // Muted Sage
    supporting: '#928078', // Warm Taupe
    textPrimary: '#272223', // Charcoal
    textSecondary: '#7A6B69', // Muted Taupe
    decorativeGold: '#5E232B', // Deep Burgundy
    blushPink: '#F3D5DE',
    dustyRose: '#C98C96',
    mutedSage: '#8FA08B',
    warmTaupe: '#928078',
    burgundy: '#5E232B',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
