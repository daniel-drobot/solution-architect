import { motion } from 'motion/react'

export function ActivePill({ group }: { group: string }) {
  return (
    <motion.span
      aria-hidden
      layoutId={group}
      className="absolute inset-0 rounded-lg bg-studio-panel shadow-studio-control"
    />
  )
}
