import { useReactFlow } from '@xyflow/react'
import { Focus } from 'lucide-react'
import { isFoundation, sourcePath } from '../registry/stories'
import { CopyButton } from '../ui/CopyButton'
import { IconButton } from '../ui/IconButton'
import { FactList } from './FactList'
import { FilePath } from './FilePath'
import { InspectorCard } from './InspectorCard'
import type { FrameNode } from './nodes'
import { useFrameFacts } from './useFrameFacts'
import { fitOptions } from './viewport'

export function Inspector({ node }: { node: FrameNode }) {
  const { fitView } = useReactFlow()
  const { facts, context } = useFrameFacts(node.data)
  const { ref, story } = node.data
  const foundation = isFoundation(ref)
  const path = sourcePath(ref)
  const reference = [`${path}: ${story.title} (${story.kind})`, ...context].join(', ')

  return (
    <InspectorCard
      label="Selected frame"
      title={story.title}
      subtitle={foundation ? 'Built from project tokens' : <FilePath path={path} />}
      action={
        <IconButton
          label="Zoom to frame"
          align="end"
          icon={Focus}
          onClick={() =>
            void fitView({ nodes: [{ id: node.id }], ...fitOptions, maxZoom: 1, duration: 320 })
          }
        />
      }
    >
      {!foundation && (
        <>
          <FactList facts={facts} />
          <CopyButton key={reference} label="Copy reference for agent" text={reference} />
          <p className="px-1 text-xs text-studio-muted">
            Click a component in the frame to select it.
          </p>
        </>
      )}
    </InspectorCard>
  )
}
