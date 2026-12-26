import { Panel } from '@xyflow/react'
import { AnimatePresence } from 'motion/react'
import { Inspector } from './Inspector'
import type { FrameNode } from './nodes'

export function SelectionPanel({ node }: { node: FrameNode | undefined }) {
  return (
    <Panel position="top-right" className="max-w-[calc(100%-2rem)]">
      <AnimatePresence>{node && <Inspector key="inspector" node={node} />}</AnimatePresence>
    </Panel>
  )
}
