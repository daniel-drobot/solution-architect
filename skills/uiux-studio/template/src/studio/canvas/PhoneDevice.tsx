import { ComponentOutlines } from '../selection/ComponentOutlines'
import { useComponentSelection } from '../selection/ComponentSelection'
import { useComponentPicker } from '../selection/useComponentPicker'
import { DeviceApp, type DeviceProps } from './DeviceApp'
import { FrameHeader } from './FrameHeader'

export function PhoneDevice({ device, environment }: DeviceProps) {
  const { width, height } = environment.resolution
  const { selecting } = useComponentSelection()
  const { current, candidate, handlers } = useComponentPicker({
    nodeId: device.id,
    active: selecting,
  })
  return (
    <article {...handlers} data-frame className="group/frame relative">
      <FrameHeader title={device.title} detail={`${width} × ${height}`} raised />
      <div
        className={`${selecting ? '' : 'nodrag nopan nowheel'} pointer-events-auto cursor-default overflow-hidden rounded-[48px] bg-studio-panel shadow-[0_0_0_9px_#0c0d0e,0_0_0_11px_#5b6369,0_0_0_12px_#23272a,0_48px_80px_-16px_rgb(0_0_0/0.42)]`}
      >
        <DeviceApp device={device} environment={environment} inert={selecting} />
      </div>
      <ComponentOutlines current={current} candidate={candidate} />
    </article>
  )
}
