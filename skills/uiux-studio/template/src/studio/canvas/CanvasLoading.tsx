import { motion } from 'motion/react'
import { CropMarks } from '../ui/CropMarks'

export function CanvasLoading() {
  return (
    <div role="status" className="grid h-full place-items-center">
      <span className="sr-only">Loading canvas</span>
      <motion.span
        aria-hidden
        className="relative size-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.3, 1] }}
        transition={{ duration: 1.6, delay: 0.2, repeat: Infinity, repeatType: 'mirror' }}
      >
        <CropMarks />
      </motion.span>
    </div>
  )
}
