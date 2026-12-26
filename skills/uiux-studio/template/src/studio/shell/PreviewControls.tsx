import { Languages, Moon, Sun } from 'lucide-react'
import { findPlatform } from '../preview/usePreviewEnvironment'
import { project } from '../registry/project'
import { useStudio, useStudioDispatch } from '../store/store'
import { studioActions } from '../store/studioSlice'
import { IconButton } from '../ui/IconButton'
import { OptionMenu } from '../ui/OptionMenu'
import { platformIcon } from '../ui/platformIcon'
import { ResolutionGlyph } from '../ui/ResolutionGlyph'

const localeOptions = project.locales.map(({ id, label }) => ({ value: id, label }))

export function PreviewControls({ platformIds }: { platformIds: string[] }) {
  const dispatch = useStudioDispatch()
  const theme = useStudio((state) => state.theme)
  const localeId = useStudio((state) => state.localeId)
  const resolutionIds = useStudio((state) => state.resolutionIds)
  const isLight = theme === 'light'

  return (
    <div className="flex items-center gap-0.5">
      {platformIds.map(findPlatform).map((platform) => (
        <OptionMenu
          key={platform.id}
          label={`${platform.label} resolution`}
          icon={platformIcon(platform)}
          value={resolutionIds[platform.id] ?? platform.defaultResolution}
          options={platform.resolutions.map((resolution) => ({
            value: resolution.id,
            label: resolution.label,
            detail: `${resolution.width} × ${resolution.height}`,
            leading: <ResolutionGlyph {...resolution} />,
          }))}
          onChange={(resolutionId) =>
            dispatch(studioActions.resolutionSelected({ platformId: platform.id, resolutionId }))
          }
        />
      ))}
      <OptionMenu
        label="Language"
        icon={Languages}
        value={localeId}
        options={localeOptions}
        onChange={(id) => dispatch(studioActions.localeSelected(id))}
      />
      <IconButton
        label={isLight ? 'Dark theme' : 'Light theme'}
        align="end"
        icon={isLight ? Moon : Sun}
        iconKey={theme}
        onClick={() => dispatch(studioActions.themeToggled())}
      />
    </div>
  )
}
