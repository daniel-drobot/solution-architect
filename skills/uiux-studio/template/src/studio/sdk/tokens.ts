export type ThemeId = 'light' | 'dark'

export interface TypeStyle {
  size: number
  line: number
  weight: number
  family: string
  usage: string
}

export interface ColorPair {
  label: string
  foreground: string
  background: string
}

export interface DesignTokens {
  palette: Record<string, Record<string, string>>
  colors: Record<ThemeId, Record<string, string>>
  contrastPairs: ColorPair[]
  fontFamilies: Record<string, string>
  typography: Record<string, Record<string, TypeStyle>>
  spacing: Record<string, number>
  radius: Record<string, number>
  elevation: Record<ThemeId, Record<string, string>>
  motion: Record<string, string>
}
