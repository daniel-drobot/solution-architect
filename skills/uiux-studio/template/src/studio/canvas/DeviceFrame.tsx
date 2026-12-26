import type { NodeProps } from '@xyflow/react'
import { memo } from 'react'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import type { DeviceNode } from './nodes'
import { PhoneDevice } from './PhoneDevice'
import { WindowDevice } from './WindowDevice'

export const DeviceFrame = memo(function DeviceFrame({ data }: NodeProps<DeviceNode>) {
  const environment = usePreviewEnvironment(data.device.platform)
  const Device = environment.platform.chrome === 'phone' ? PhoneDevice : WindowDevice
  return <Device device={data.device} environment={environment} />
})
