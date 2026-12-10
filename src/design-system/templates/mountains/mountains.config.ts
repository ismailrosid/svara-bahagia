import { SVARA_GLOBAL_IDENTITY } from '@/design-system/global/design-identity'
import { GLOBAL_TYPOGRAPHY } from '@/design-system/global/typography'
import type { TemplatePaletteTokens } from '@/design-system/global/visual-tokens'

export interface MountainsTemplateConfig {
  themeId: number
  templateName: string
  category: string
  style: string
  mood: string[]
  experience: string
  isPremium: boolean
  globalIdentity: typeof SVARA_GLOBAL_IDENTITY
  palette: TemplatePaletteTokens & {
    mistyWhite: string
    forestGreen: string
    stoneGrey: string
  }
  typography: typeof GLOBAL_TYPOGRAPHY
}

export const MOUNTAINS_CONFIG: MountainsTemplateConfig = {
  themeId: 9,
  templateName: 'Mountains',
  category: 'Floral',
  style: 'Romantic Alpine Escape',
  mood: ['Peaceful', 'Romantic', 'Dreamy', 'Natural', 'Serene', 'Timeless'],
  experience: 'Where Two Hearts Meet the Mountains',
  isPremium: false,
  globalIdentity: SVARA_GLOBAL_IDENTITY,
  palette: {
    mistyWhite: '#F6F7F5', // Misty White
    primaryBg: '#FAF8F3', // Warm Ivory
    secondaryBg: '#ECEEEB', // Soft Mist
    primaryAccent: '#7F917B', // Sage Green
    secondaryAccent: '#CFA6AB', // Muted Dusty Pink
    supporting: '#647056', // Muted Olive
    textPrimary: '#2B3E31', // Forest Green
    textSecondary: '#767C7A', // Stone Grey
    decorativeGold: '#5E5045', // Earthy Brown
    forestGreen: '#2B3E31',
    stoneGrey: '#767C7A',
  },
  typography: GLOBAL_TYPOGRAPHY,
}
