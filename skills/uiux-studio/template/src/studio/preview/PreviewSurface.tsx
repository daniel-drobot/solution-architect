import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { project } from '../registry/project'
import { PreviewContext, type PreviewEnvironment } from '../sdk/preview'
import { createCssVariables } from './cssVariables'
import { PhoneChrome } from './PhoneChrome'

const COMPONENT_PREVIEW_HEIGHT = 480
const PHONE_SAFE_AREA = { top: '52px', bottom: '28px' }

const contentStyles = {
  component: 'grid grid-cols-1',
  screen: 'grid min-h-(--preview-height) grid-cols-1',
  device:
    'grid h-(--preview-height) grid-cols-1 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none] *:min-h-(--preview-height)',
}

export interface PreviewSurfaceProps {
  environment: PreviewEnvironment
  mode: 'component' | 'screen' | 'device'
  width?: number | 'fit-content'
  padded?: boolean
  children: ReactNode
}

export function PreviewSurface({
  environment,
  mode,
  width,
  padded,
  children,
}: PreviewSurfaceProps) {
  const { theme, platform, resolution, locale } = environment
  const variables = useMemo(
    () => createCssVariables(project.tokens, theme, platform.id),
    [theme, platform.id],
  )
  const height = mode === 'component' ? COMPONENT_PREVIEW_HEIGHT : resolution.height
  const showPhoneChrome = mode !== 'component' && platform.chrome === 'phone'

  return (
    <PreviewContext value={environment}>
      <div
        data-preview
        data-hug={width === 'fit-content'}
        lang={locale.id}
        dir={locale.dir}
        className={`@container/preview relative overflow-hidden contain-layout data-[hug=true]:[container-type:normal] ${padded ? 'rounded-lg bg-(--color-background,transparent) p-4' : ''}`}
        style={
          {
            ...variables,
            '--preview-height': `${height}px`,
            '--safe-top': showPhoneChrome ? PHONE_SAFE_AREA.top : '0px',
            '--safe-bottom': showPhoneChrome ? PHONE_SAFE_AREA.bottom : '0px',
            width: width ?? resolution.width,
          } as CSSProperties
        }
      >
        <div
          className={contentStyles[mode]}
          data-preview-scroller={mode === 'device' ? '' : undefined}
        >
          {children}
        </div>
        {showPhoneChrome && <PhoneChrome />}
      </div>
    </PreviewContext>
  )
}
