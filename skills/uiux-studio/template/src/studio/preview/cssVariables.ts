import type { CSSProperties } from 'react'
import type { DesignTokens, ThemeId } from '../sdk'

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const prefixed = (prefix: string, values: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [`--${prefix}-${kebab(key)}`, value]),
  )

const pixels = (values: Record<string, number>) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, `${value}px`]))

export function createCssVariables(
  tokens: DesignTokens,
  theme: ThemeId,
  platformId: string,
): CSSProperties {
  const scale = tokens.typography[platformId] ?? {}
  const typeStyles = Object.fromEntries(
    Object.entries(scale).map(([key, { weight, size, line, family }]) => [
      key,
      `${weight} ${size}px/${line}px ${tokens.fontFamilies[family] ?? family}`,
    ]),
  )
  return {
    colorScheme: theme,
    ...prefixed('color', tokens.colors[theme]),
    ...prefixed('type', typeStyles),
    ...prefixed('space', pixels(tokens.spacing)),
    ...prefixed('radius', pixels(tokens.radius)),
    ...prefixed('elevation', tokens.elevation[theme]),
    ...prefixed('motion', tokens.motion),
  }
}
