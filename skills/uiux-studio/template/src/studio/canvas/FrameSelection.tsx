import { screenPath, sourcePath } from '../registry/stories'
import { useComponentSelection } from '../selection/ComponentSelection'
import { pickedChain } from '../selection/pickedChain'
import { ComponentInspector } from './ComponentInspector'
import { Inspector } from './Inspector'
import type { FrameNode } from './nodes'
import { SelectionPanel } from './SelectionPanel'

export function FrameSelection({ node }: { node: FrameNode | undefined }) {
  const { selecting, picked } = useComponentSelection()
  if (!node || !selecting) return <SelectionPanel>{null}</SelectionPanel>

  const { ref, story, state, platform } = node.data
  const chain = pickedChain(picked, node.id, screenPath(ref, story))
  return (
    <SelectionPanel>
      {picked && chain[picked.depth] ? (
        <ComponentInspector
          frame={{ title: story.title, path: sourcePath(ref), state, platform }}
          picked={picked}
          chain={chain}
        />
      ) : (
        <Inspector node={node} />
      )}
    </SelectionPanel>
  )
}
