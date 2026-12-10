export interface TemplatePaletteTokens {
  primaryBg: string
  secondaryBg: string
  primaryAccent: string
  secondaryAccent: string
  supporting: string
  textPrimary: string
  textSecondary: string
  decorativeGold: string
}

export interface GlobalVisualTokens {
  radii: {
    card: string
    pill: string
    arch: string
  }
  shadows: {
    soft: string
    elevated: string
  }
  spacing: {
    sectionY: string
    containerMax: string
  }
}

export const GLOBAL_VISUAL_TOKENS: GlobalVisualTokens = {
  radii: {
    card: '28px',
    pill: '9999px',
    arch: '9999px 9999px 32px 32px',
  },
  shadows: {
    soft: '0 16px 42px -18px rgba(61, 48, 40, 0.14)',
    elevated: '0 24px 56px -18px rgba(61, 48, 40, 0.22)',
  },
  spacing: {
    sectionY: 'py-20 sm:py-26',
    containerMax: 'max-w-6xl mx-auto px-5 sm:px-8',
  },
}
