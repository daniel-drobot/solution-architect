import { Panel } from '@xyflow/react'
import { AnimatePresence, motion } from 'motion/react'
import { screenPath } from '../registry/stories'
import { componentsAt } from '../selection/componentTree'
import { useComponentSelection } from '../selection/ComponentSelection'
import { ComponentInspector } from './ComponentInspector'
import { Inspector } from './Inspector'
import type { FrameNode } from './nodes'

export function SelectionPanel({ node }: { node: FrameNode | undefined }) {
  const { picked } = useComponentSelection()
  const chain =
    node && picked?.nodeId === node.id && picked.element.isConnected
      ? componentsAt(picked.element, screenPath(node.data.ref, node.data.story))
      : []
  const instance = picked && chain[picked.depth]

  return (
    <Panel position="top-right" className="max-w-[calc(100%-2rem)]">
      <AnimatePresence>
        {node && (
          <motion.div
            key="inspector"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12, transition: { duration: 0.12 } }}
          >
            {picked && instance ? (
              <ComponentInspector node={node} picked={picked} chain={chain} instance={instance} />
            ) : (
              <Inspector node={node} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  )
}
