export const theme = {
  colors: {
    background: '#020617',
    text: '#FFFFFF',
    textSecondary: '#94A3B8',
    accent: '#EF4444',
    accent2: '#22D3EE',
    glow: '#2563EB',
    border: 'rgba(37, 99, 235, 0.25)',
    surface: 'rgba(255, 255, 255, 0.03)',
    surfaceHover: 'rgba(255, 255, 255, 0.06)',
    muted: 'rgba(255, 255, 255, 0.04)',
  },
  logos: {
    malt: '/malt.png',
    collective: '/collective.png',
    calendly: '/calendly.png',
  },
} as const

export type ThemeColors = typeof theme.colors