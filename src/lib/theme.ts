export const THEMES = {
  light: {
    bg: '#F5F4F1',
    fg: '#16150F',
    muted: 'rgba(22,21,15,0.55)',
    faint: 'rgba(22,21,15,0.34)',
    hair: 'rgba(22,21,15,0.14)',
    surface: '#FFFFFF',
    chip: 'rgba(22,21,15,0.05)',
  },
  dark: {
    bg: '#121211',
    fg: '#F3F2EC',
    muted: 'rgba(243,242,236,0.58)',
    faint: 'rgba(243,242,236,0.36)',
    hair: 'rgba(243,242,236,0.16)',
    surface: '#1B1B19',
    chip: 'rgba(243,242,236,0.07)',
  },
} as const

export function onAccent(hex: string): string {
  const h = (hex || '#000').replace('#', '')
  const r = parseInt(h.slice(0, 2), 16) / 255
  const g = parseInt(h.slice(2, 4), 16) / 255
  const b = parseInt(h.slice(4, 6), 16) / 255
  const lin = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  return L > 0.45 ? '#16150F' : '#FFFFFF'
}

export function getThemeVars(
  isDark: boolean,
  accent: string,
): Record<string, string> {
  const t = isDark ? THEMES.dark : THEMES.light
  return {
    '--bg': t.bg,
    '--fg': t.fg,
    '--muted': t.muted,
    '--faint': t.faint,
    '--hair': t.hair,
    '--surface': t.surface,
    '--chip': t.chip,
    '--accent': accent,
    '--on-accent': onAccent(accent),
  }
}

export const ACCENT_OPTIONS = [
  '#2B43FF',
  '#C8F24E',
  '#FF4A33',
  '#6E54FF',
  '#1F8A5B',
] as const