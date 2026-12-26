import { createContext, use } from 'react'
import type { Locale, Platform, Resolution } from './model'
import type { ThemeId } from './tokens'

export interface PreviewEnvironment {
  locale: Locale
  theme: ThemeId
  platform: Platform
  resolution: Resolution
}

export const PreviewContext = createContext<PreviewEnvironment | null>(null)

export function usePreview(): PreviewEnvironment {
  const environment = use(PreviewContext)
  if (!environment) throw new Error('usePreview must be used inside a PreviewSurface')
  return environment
}
