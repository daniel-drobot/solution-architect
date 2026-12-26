import { Suspense } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import type { PrototypeDevice } from '../sdk'
import type { PreviewEnvironment } from '../sdk/preview'
import { ErrorBoundary } from './ErrorBoundary'

export interface DeviceAppProps {
  device: PrototypeDevice
  environment: PreviewEnvironment
}

export function DeviceApp({ device, environment }: DeviceAppProps) {
  return (
    <ErrorBoundary label={device.title}>
      <PreviewSurface environment={environment} mode="device">
        <Suspense fallback={null}>
          <device.App deviceId={device.id} />
        </Suspense>
      </PreviewSurface>
    </ErrorBoundary>
  )
}
