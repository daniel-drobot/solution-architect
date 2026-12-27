import { X } from 'lucide-react'
import { sourcePath } from '../registry/stories'
import type { ComponentInstance } from '../selection/componentTree'
import { useComponentSelection, type PickedComponent } from '../selection/ComponentSelection'
import { plainProps, textOf } from '../selection/describeInstance'
import { CopyButton } from '../ui/CopyButton'
import { IconButton } from '../ui/IconButton'
import { ComponentTrail } from './ComponentTrail'
import { FactList } from './FactList'
import { FilePath } from './FilePath'
import { InspectorCard } from './InspectorCard'
import type { FrameNode } from './nodes'
import { describeFacts, useFrameFacts } from './useFrameFacts'

export interface ComponentInspectorProps {
  node: FrameNode
  picked: PickedComponent
  chain: ComponentInstance[]
  instance: ComponentInstance
}

export function ComponentInspector({ node, picked, chain, instance }: ComponentInspectorProps) {
  const { pick } = useComponentSelection()
  const { context } = useFrameFacts(node)
  const { ref, story } = node.data
  const { name, path } = instance.source
  const text = textOf(instance)
  const variant = picked.element.closest<HTMLElement>('[data-variant]')?.dataset.variant
  const facts = [
    ...(variant ? [{ name: 'Variant', value: variant }] : []),
    ...(text ? [{ name: 'Text', value: `“${text}”` }] : []),
    ...plainProps(instance),
  ]
  const isStoryItself = path === sourcePath(ref)
  const reference = [
    `${path}: ${name} (component)`,
    ...describeFacts(facts),
    ...(isStoryItself ? [] : [`inside: ${sourcePath(ref)}`]),
    ...context,
  ].join(', ')

  return (
    <InspectorCard
      label="Selected component"
      title={name}
      subtitle={<FilePath path={path} />}
      action={
        <IconButton label="Back to frame" align="end" icon={X} onClick={() => pick(undefined)} />
      }
    >
      <ComponentTrail
        frameTitle={story.title}
        names={chain.map(({ source }) => source.name)}
        depth={picked.depth}
        onSelect={(depth) => pick(depth === undefined ? undefined : { ...picked, depth })}
      />
      {facts.length > 0 && <FactList facts={facts} />}
      <CopyButton key={reference} label="Copy reference for agent" text={reference} />
    </InspectorCard>
  )
}
