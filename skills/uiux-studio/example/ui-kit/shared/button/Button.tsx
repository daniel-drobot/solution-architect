import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export interface ButtonProps {
  icon?: LucideIcon
  onClick?: () => void
  children: ReactNode
}

export function Button({ icon: Glyph, onClick, children }: ButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      className="flex min-h-12 items-center justify-center gap-(--space-2) rounded-md bg-(--color-primary) px-(--space-4) text-(--color-on-primary) [font:var(--type-label)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary)"
      onClick={onClick}
    >
      {Glyph && <Glyph size={20} aria-hidden />}
      {children}
    </motion.button>
  )
}
