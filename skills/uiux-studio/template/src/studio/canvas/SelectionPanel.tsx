import { Panel } from '@xyflow/react'
import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'

export function SelectionPanel({ children }: { children: ReactNode }) {
  return (
    <Panel position="top-right" className="max-w-[calc(100%-2rem)]">
      <AnimatePresence>
        {children && (
          <motion.div
            key="inspector"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12, transition: { duration: 0.12 } }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  )
}
