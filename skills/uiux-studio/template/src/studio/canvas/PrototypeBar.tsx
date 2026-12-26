import { Panel } from '@xyflow/react'
import { RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

export interface PrototypeBarProps {
  hint: string
  onRestart: () => void
}

export function PrototypeBar({ hint, onRestart }: PrototypeBarProps) {
  const [turning, setTurning] = useState(false)
  return (
    <Panel position="top-center" className="w-max max-w-[calc(100%-2rem)]">
      <div className="flex items-center gap-3 rounded-xl bg-studio-panel py-1 pr-1 pl-3.5 text-ui text-studio-ink shadow-studio-float">
        <span>{hint}</span>
        <button
          type="button"
          disabled={turning}
          className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-studio-hover px-2.5 font-medium"
          onClick={() => setTurning(true)}
        >
          <motion.span
            initial={false}
            animate={{ rotate: turning ? -360 : 0 }}
            transition={{ duration: 0.3 }}
            onAnimationComplete={() => turning && onRestart()}
          >
            <RotateCcw size={14} aria-hidden />
          </motion.span>
          Restart
        </button>
      </div>
    </Panel>
  )
}
