import { useLocation } from 'react-router'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'

export interface Fact {
  name: string
  value: string
}

export interface FrameContext {
  platform?: string
  state?: string
  device?: string
}

export const describeFacts = (facts: Fact[]) =>
  facts.map(({ name, value }) => `${name.toLowerCase()}: ${value}`)

export function useFrameFacts({ platform: platformId, state, device }: FrameContext) {
  const { pathname } = useLocation()
  const { platform, resolution, theme, locale } = usePreviewEnvironment(platformId)
  const facts: Fact[] = [
    ...(state === undefined ? [] : [{ name: 'State', value: state }]),
    ...(device === undefined ? [] : [{ name: 'Device', value: device }]),
    { name: 'Platform', value: platform.label },
    { name: 'Resolution', value: `${resolution.width} × ${resolution.height}` },
    { name: 'Theme', value: theme === 'light' ? 'Light' : 'Dark' },
    { name: 'Language', value: locale.label },
  ]
  return { facts, context: [...describeFacts(facts), `canvas: ${pathname}`] }
}
