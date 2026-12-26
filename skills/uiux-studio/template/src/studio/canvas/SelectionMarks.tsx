import { motion } from 'motion/react'
import { CropMarks } from '../ui/CropMarks'

export function SelectionMarks({ size }: { size?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.12 }}
      className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_0_0_calc(1.5px*var(--studio-label-scale))_var(--studio-mark)]"
    >
      <CropMarks />
      {size && (
        <span className="absolute top-full left-1/2 origin-top -translate-x-1/2 scale-(--studio-label-scale)">
          <span className="mt-2 block rounded-md bg-studio-mark px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap text-studio-on-mark">
            {size}
          </span>
        </span>
      )}
    </motion.div>
  )
}
