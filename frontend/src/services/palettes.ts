export interface Palette {
  name: string
  label: string
  colors: Record<string, string>
}

export const palettes: Palette[] = [
  {
    name: 'forest',
    label: 'Forêt',
    colors: {
      '--dark-green': '#1B4332',
      '--medium-green': '#2D6A4F',
      '--light-green': '#95D5B2',
      '--pale-green': '#D8F3DC',
      '--cream': '#F3F1EC',
      '--cream-dark': '#E8E5DE',
      '--red': '#E5484D',
      '--red-bg': '#FEF2F2',
    },
  },
  {
    name: 'ocean',
    label: 'Océan',
    colors: {
      '--dark-green': '#1A3A4A',
      '--medium-green': '#2C5F7A',
      '--light-green': '#8BC4D9',
      '--pale-green': '#D4ECF4',
      '--cream': '#F0F4F6',
      '--cream-dark': '#E0E8EC',
      '--red': '#D94A4A',
      '--red-bg': '#FDF0F0',
    },
  },
  {
    name: 'terracotta',
    label: 'Terre cuite',
    colors: {
      '--dark-green': '#5C3A2E',
      '--medium-green': '#8B5E3C',
      '--light-green': '#D4A574',
      '--pale-green': '#F0DFCC',
      '--cream': '#F5F0EB',
      '--cream-dark': '#E8E0D8',
      '--red': '#C0392B',
      '--red-bg': '#FDF0EF',
    },
  },
  {
    name: 'slate',
    label: 'Ardoise',
    colors: {
      '--dark-green': '#2C3E50',
      '--medium-green': '#4A6B8A',
      '--light-green': '#A0B8CC',
      '--pale-green': '#D8E2EC',
      '--cream': '#F0F2F5',
      '--cream-dark': '#E0E4EA',
      '--red': '#E74C3C',
      '--red-bg': '#FDF0EF',
    },
  },
  {
    name: 'warm',
    label: 'Chaume',
    colors: {
      '--dark-green': '#4A3728',
      '--medium-green': '#7A5C3A',
      '--light-green': '#C4A97A',
      '--pale-green': '#EDE0CC',
      '--cream': '#F8F4EE',
      '--cream-dark': '#EDE6DC',
      '--red': '#C0392B',
      '--red-bg': '#FDF0EF',
    },
  },
]

const STORAGE_KEY = 'quinc-palette'

export function loadPalette(): string {
  return localStorage.getItem(STORAGE_KEY) || 'forest'
}

export function savePalette(name: string) {
  localStorage.setItem(STORAGE_KEY, name)
}

export function getPalette(name: string): Palette {
  return palettes.find(p => p.name === name) || palettes[0]
}

export function applyPalette(name: string) {
  const palette = getPalette(name)
  const root = document.documentElement
  for (const [key, value] of Object.entries(palette.colors)) {
    root.style.setProperty(key, value)
  }
}
