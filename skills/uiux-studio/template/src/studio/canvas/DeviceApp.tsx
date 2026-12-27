import { Suspense } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import type { PrototypeDevice } from '../sdk'
import type { PreviewEnvironment } from '../sdk/preview'
import { ErrorBoundary } from './ErrorBoundary'

export interface DeviceProps {
  device: PrototypeDevice
  environment: PreviewEnvironment
}

export interface DeviceAppProps extends DeviceProps {
  inert: boolean
}

export function DeviceApp({ device, environment, inert }: DeviceAppProps) {
  return (
    <div inert={inert}>
      <ErrorBoundary label={device.title}>
        <PreviewSurface environment={environment} mode="device">
          <Suspense fallback={null}>
            <device.App deviceId={device.id} />
          </Suspense>
        </PreviewSurface>
      </ErrorBoundary>
    </div>
  )
}
