import type { LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { iconSwap } from '../motion/transitions'
import { Tooltip, type TooltipProps } from './Tooltip'

export interface IconButtonProps extends TooltipProps {
  icon: LucideIcon
  iconKey?: string
  pressed?: boolean
  onClick: () => void
}

export function IconButton({
  icon: Glyph,
  iconKey = 'icon',
  pressed,
  onClick,
  ...tooltip
}: IconButtonProps) {
  return (
    <motion.button
      type="button"
      aria-label={tooltip.label}
      aria-pressed={pressed}
      whileTap={{ scale: 0.92 }}
      className="group/tip relative grid size-8 shrink-0 place-items-center rounded-lg text-studio-muted transition-colors hover:bg-studio-hover hover:text-studio-ink"
      onClick={onClick}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={iconKey} {...iconSwap}>
          <Glyph size={16} strokeWidth={1.75} aria-hidden />
        </motion.span>
      </AnimatePresence>
      <Tooltip {...tooltip} />
    </motion.button>
  )
}
