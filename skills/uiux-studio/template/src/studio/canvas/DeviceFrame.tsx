import type { NodeProps } from '@xyflow/react'
import { memo, Suspense } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import { BrowserBar } from './BrowserBar'
import { ErrorBoundary } from './ErrorBoundary'
import { FrameHeader } from './FrameHeader'
import type { DeviceNode } from './nodes'

const windowShell = 'rounded-xl shadow-studio-device'
const phoneShell =
  'rounded-[48px] shadow-[0_0_0_9px_#0c0d0e,0_0_0_11px_#5b6369,0_0_0_12px_#23272a,0_48px_80px_-16px_rgb(0_0_0/0.42)]'

export const DeviceFrame = memo(function DeviceFrame({ data }: NodeProps<DeviceNode>) {
  const { device } = data
  const environment = usePreviewEnvironment(device.platform)
  const { width, height } = environment.resolution
  const isPhone = environment.platform.chrome === 'phone'
  return (
    <article data-frame className="group/frame relative">
      <FrameHeader title={device.title} detail={`${width} × ${height}`} raised />
      <div
        className={`nodrag nopan nowheel pointer-events-auto cursor-default overflow-hidden bg-studio-panel ${isPhone ? phoneShell : windowShell}`}
      >
        {!isPhone && <BrowserBar title={device.title} />}
        <ErrorBoundary label={device.title}>
          <PreviewSurface environment={environment} mode="device">
            <Suspense fallback={null}>
              <device.App deviceId={device.id} />
            </Suspense>
          </PreviewSurface>
        </ErrorBoundary>
      </div>
    </article>
  )
})
