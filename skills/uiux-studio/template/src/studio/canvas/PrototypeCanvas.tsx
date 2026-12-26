import { useState } from 'react'
import type { PrototypeDefinition } from '../sdk'
import { componentSpacing } from './arrange'
import { CanvasStage } from './CanvasStage'
import { createDeviceNodes } from './nodes'
import { PrototypeBar } from './PrototypeBar'
import { useArrangedNodes } from './useArrangedNodes'

interface PrototypeCanvasProps {
  prototype: PrototypeDefinition
}

function PrototypeStage({
  prototype,
  onRestart,
}: PrototypeCanvasProps & { onRestart: () => void }) {
  const { nodes, onNodesChange } = useArrangedNodes(
    () => createDeviceNodes(prototype),
    componentSpacing,
  )
  return (
    <CanvasStage label={`${prototype.title} prototype`} nodes={nodes} onNodesChange={onNodesChange}>
      <PrototypeBar hint={prototype.hint} onRestart={onRestart} />
    </CanvasStage>
  )
}

export function PrototypeCanvas({ prototype }: PrototypeCanvasProps) {
  const [run, setRun] = useState(0)
  const { StateProvider } = prototype
  return (
    <StateProvider key={run}>
      <PrototypeStage prototype={prototype} onRestart={() => setRun((current) => current + 1)} />
    </StateProvider>
  )
}
