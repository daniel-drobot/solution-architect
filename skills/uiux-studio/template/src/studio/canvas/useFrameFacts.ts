import { useLocation } from 'react-router'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import type { FrameNode } from './nodes'

export interface Fact {
  name: string
  value: string
}

export const describeFacts = (facts: Fact[]) =>
  facts.map(({ name, value }) => `${name.toLowerCase()}: ${value}`)

export function useFrameFacts({ data }: FrameNode) {
  const { pathname } = useLocation()
  const { platform, resolution, theme, locale } = usePreviewEnvironment(data.platform)
  const facts: Fact[] = [
    ...(data.state === undefined ? [] : [{ name: 'State', value: data.state }]),
    { name: 'Platform', value: platform.label },
    { name: 'Resolution', value: `${resolution.width} × ${resolution.height}` },
    { name: 'Theme', value: theme === 'light' ? 'Light' : 'Dark' },
    { name: 'Language', value: locale.label },
  ]
  return { facts, context: [...describeFacts(facts), `canvas: ${pathname}`] }
}
