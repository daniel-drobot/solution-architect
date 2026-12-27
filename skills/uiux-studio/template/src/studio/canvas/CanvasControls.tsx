import { Panel, useReactFlow, useViewport } from '@xyflow/react'
import { LayoutGrid, Maximize, Minus, Plus } from 'lucide-react'
import { useCallback, useEffect } from 'react'
import { IconButton } from '../ui/IconButton'
import { Tooltip } from '../ui/Tooltip'
import { useComponentSelection } from '../selection/ComponentSelection'
import { isShortcut } from './shortcuts'
import { ToolSwitch } from './ToolSwitch'
import { fitOptions } from './viewport'

const ZOOM_DURATION = 240

export interface CanvasControlsProps {
  onResetLayout?: () => void
  maxFitZoom: number
}

export function CanvasControls({ onResetLayout, maxFitZoom }: CanvasControlsProps) {
  const { zoomIn, zoomOut, zoomTo, fitView } = useReactFlow()
  const { zoom } = useViewport()
  const { selecting, changeTool } = useComponentSelection()

  const fit = useCallback(
    () => void fitView({ ...fitOptions, maxZoom: maxFitZoom, duration: ZOOM_DURATION }),
    [fitView, maxFitZoom],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isShortcut(event)) return
      if (event.key === '+' || event.key === '=') void zoomIn({ duration: ZOOM_DURATION })
      else if (event.key === '-') void zoomOut({ duration: ZOOM_DURATION })
      else if (event.key === '0') void zoomTo(1, { duration: ZOOM_DURATION })
      else if (event.key === 'f') fit()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomIn, zoomOut, zoomTo, fit])

  return (
    <Panel
      position="bottom-center"
      className="flex items-center gap-0.5 rounded-xl bg-studio-panel p-1 text-ui shadow-studio-float"
    >
      {changeTool && (
        <>
          <ToolSwitch tool={selecting ? 'select' : 'interact'} onChange={changeTool} />
          <span aria-hidden className="mx-1 h-4 w-px bg-studio-line" />
        </>
      )}
      <IconButton
        label="Zoom out"
        shortcut="-"
        side="top"
        icon={Minus}
        onClick={() => void zoomOut({ duration: ZOOM_DURATION })}
      />
      <button
        type="button"
        aria-label={`Zoom ${Math.round(zoom * 100)}%. Reset to 100%`}
        className="group/tip relative h-8 min-w-13 rounded-lg font-medium text-studio-ink transition-colors hover:bg-studio-hover"
        onClick={() => void zoomTo(1, { duration: ZOOM_DURATION })}
      >
        {Math.round(zoom * 100)}%
        <Tooltip label="Zoom to 100%" shortcut="0" side="top" />
      </button>
      <IconButton
        label="Zoom in"
        shortcut="+"
        side="top"
        icon={Plus}
        onClick={() => void zoomIn({ duration: ZOOM_DURATION })}
      />
      <span aria-hidden className="mx-1 h-4 w-px bg-studio-line" />
      <IconButton label="Fit canvas" shortcut="F" side="top" icon={Maximize} onClick={fit} />
      {onResetLayout && (
        <IconButton
          label="Reset frame positions"
          side="top"
          icon={LayoutGrid}
          onClick={onResetLayout}
        />
      )}
    </Panel>
  )
}
