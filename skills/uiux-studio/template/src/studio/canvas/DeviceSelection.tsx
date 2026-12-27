import type { PrototypeDevice } from '../sdk'
import { useComponentSelection } from '../selection/ComponentSelection'
import { pickedChain } from '../selection/pickedChain'
import { ComponentInspector } from './ComponentInspector'
import { SelectionPanel } from './SelectionPanel'

export function DeviceSelection({ devices }: { devices: PrototypeDevice[] }) {
  const { selecting, picked } = useComponentSelection()
  const device = selecting ? devices.find(({ id }) => id === picked?.nodeId) : undefined
  if (!device || !picked) return <SelectionPanel>{null}</SelectionPanel>

  const chain = pickedChain(picked, device.id)
  const screen = chain.find(({ source }) => source.name.endsWith('Screen')) ?? chain[0]
  return (
    <SelectionPanel>
      {screen && chain[picked.depth] ? (
        <ComponentInspector
          frame={{
            title: device.title,
            path: screen.source.path,
            device: device.title,
            platform: device.platform,
          }}
          picked={picked}
          chain={chain}
        />
      ) : null}
    </SelectionPanel>
  )
}
