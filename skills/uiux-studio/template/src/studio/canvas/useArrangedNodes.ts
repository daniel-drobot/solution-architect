import type { NodeChangeset } from '@xyflow/react'
import { useCallback, useState } from 'react'
import { arrange, type Spacing } from './arrange'
import type { StudioNode } from './nodes'

export function useArrangedNodes(createNodes: () => StudioNode[], spacing: Spacing) {
  const [nodes, setNodes] = useState(createNodes)

  const onNodesChange = useCallback(
    (changes: NodeChangeset<StudioNode>) =>
      setNodes((current) => {
        const dragged = new Set(
          changes.getByType('position').flatMap(({ id, position }) => (position ? [id] : [])),
        )
        const next = changes
          .applyTo(current)
          .map((node) =>
            dragged.has(node.id) && !node.data.moved
              ? ({ ...node, data: { ...node.data, moved: true } } as StudioNode)
              : node,
          )
        const resized = changes.getByType('dimensions').length > 0
        return resized ? arrange(next, spacing) : next
      }),
    [spacing],
  )

  const resetLayout = useCallback(
    () =>
      setNodes((current) =>
        arrange(
          current.map((node) => ({ ...node, data: { ...node.data, moved: false } }) as StudioNode),
          spacing,
        ),
      ),
    [spacing],
  )

  return { nodes, onNodesChange, resetLayout }
}
