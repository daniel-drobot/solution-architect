import { useMemo } from 'react'
import { project } from '../registry/project'
import type { PreviewEnvironment } from '../sdk/preview'
import { useStudio } from '../store/store'

export function findPlatform(platformId: string | undefined) {
  const platform = project.platforms.find(({ id }) => id === platformId) ?? project.platforms[0]
  if (!platform) throw new Error('The project needs at least one platform')
  return platform
}

export function usePreviewEnvironment(platformId: string | undefined): PreviewEnvironment {
  const theme = useStudio((state) => state.theme)
  const localeId = useStudio((state) => state.localeId)
  const platform = findPlatform(platformId)
  const resolutionId = useStudio((state) => state.resolutionIds[platform.id])

  return useMemo(() => {
    const locale = project.locales.find(({ id }) => id === localeId) ?? project.locales[0]
    const resolution =
      platform.resolutions.find(({ id }) => id === resolutionId) ??
      platform.resolutions.find(({ id }) => id === platform.defaultResolution)
    if (!locale) throw new Error('The project needs at least one locale')
    if (!resolution) throw new Error(`Platform "${platform.id}" has no default resolution`)
    return { theme, locale, platform, resolution }
  }, [theme, localeId, platform, resolutionId])
}
