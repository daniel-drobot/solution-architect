import { X } from 'lucide-react'
import type { ComponentInstance } from '../selection/componentTree'
import { useComponentSelection, type PickedComponent } from '../selection/ComponentSelection'
import { plainProps, textOf } from '../selection/describeInstance'
import { CopyButton } from '../ui/CopyButton'
import { IconButton } from '../ui/IconButton'
import { ComponentTrail } from './ComponentTrail'
import { FactList } from './FactList'
import { FilePath } from './FilePath'
import { InspectorCard } from './InspectorCard'
import { describeFacts, useFrameFacts, type FrameContext } from './useFrameFacts'

export interface InspectedFrame extends FrameContext {
  title: string
  path: string
}

export interface ComponentInspectorProps {
  frame: InspectedFrame
  picked: PickedComponent
  chain: ComponentInstance[]
}

export function ComponentInspector({ frame, picked, chain }: ComponentInspectorProps) {
  const { pick } = useComponentSelection()
  const { context } = useFrameFacts(frame)
  const instance = chain[picked.depth]
  if (!instance) return null

  const { name, path } = instance.source
  const text = textOf(instance)
  const variant = picked.element.closest<HTMLElement>('[data-variant]')?.dataset.variant
  const facts = [
    ...(variant ? [{ name: 'Variant', value: variant }] : []),
    ...(text ? [{ name: 'Text', value: `“${text}”` }] : []),
    ...plainProps(instance),
  ]
  const reference = [
    `${path}: ${name} (component)`,
    ...describeFacts(facts),
    ...(path === frame.path ? [] : [`inside: ${frame.path}`]),
    ...context,
  ].join(', ')

  return (
    <InspectorCard
      label="Selected component"
      title={name}
      subtitle={<FilePath path={path} />}
      action={
        <IconButton label="Clear component" align="end" icon={X} onClick={() => pick(undefined)} />
      }
    >
      <ComponentTrail
        frameTitle={frame.title}
        names={chain.map(({ source }) => source.name)}
        depth={picked.depth}
        onSelect={(depth) => pick(depth === undefined ? undefined : { ...picked, depth })}
      />
      {facts.length > 0 && <FactList facts={facts} />}
      <CopyButton key={reference} label="Copy reference for agent" text={reference} />
    </InspectorCard>
  )
}
