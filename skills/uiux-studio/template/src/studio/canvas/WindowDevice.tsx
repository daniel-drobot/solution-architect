import { Maximize2 } from 'lucide-react'
import { useMemo } from 'react'
import type { PreviewEnvironment } from '../sdk/preview'
import { ComponentOutlines } from '../selection/ComponentOutlines'
import { useComponentSelection } from '../selection/ComponentSelection'
import { useComponentPicker } from '../selection/useComponentPicker'
import { IconButton } from '../ui/IconButton'
import { BROWSER_BAR_HEIGHT, BrowserBar } from './BrowserBar'
import { DeviceApp, type DeviceProps } from './DeviceApp'
import { FrameHeader } from './FrameHeader'
import { useMaximize } from './useMaximize'
import { useWindowSize } from './useWindowSize'

export function WindowDevice({ device, environment }: DeviceProps) {
  const { slot, dialogProps, maximized, maximize, restore } = useMaximize()
  const { selecting } = useComponentSelection()
  const picking = selecting && !maximized
  const { current, candidate, handlers } = useComponentPicker({
    nodeId: device.id,
    active: picking,
  })
  const windowSize = useWindowSize()
  const { width, height } = environment.resolution

  const shown = useMemo<PreviewEnvironment>(() => {
    if (!maximized) return environment
    return {
      ...environment,
      resolution: {
        id: 'maximized',
        label: 'Maximized',
        width: windowSize.width,
        height: windowSize.height - BROWSER_BAR_HEIGHT,
      },
    }
  }, [environment, maximized, windowSize.width, windowSize.height])

  return (
    <article
      {...handlers}
      ref={slot}
      data-frame
      className="group/frame relative"
      style={{ width, height: height + BROWSER_BAR_HEIGHT }}
    >
      <FrameHeader title={device.title} detail={`${width} × ${height}`} raised>
        <span className="nodrag nopan pointer-events-auto -my-1.5">
          <IconButton
            icon={Maximize2}
            label="Maximize to window"
            side="top"
            onClick={() => void maximize()}
          />
        </span>
      </FrameHeader>
      <dialog
        {...dialogProps}
        aria-label={device.title}
        className={`${picking ? '' : 'nodrag nopan nowheel'} pointer-events-auto static isolate block size-full origin-top-left cursor-default overflow-hidden rounded-xl bg-studio-panel text-studio-ink shadow-studio-device open:fixed open:inset-0 open:max-h-none open:max-w-none open:rounded-none open:shadow-none`}
      >
        <BrowserBar
          title={device.title}
          size={`${shown.resolution.width} × ${shown.resolution.height}`}
          maximized={maximized}
          onRestore={() => void restore()}
        />
        <DeviceApp device={device} environment={shown} inert={picking} />
      </dialog>
      <ComponentOutlines current={current} candidate={candidate} />
    </article>
  )
}
