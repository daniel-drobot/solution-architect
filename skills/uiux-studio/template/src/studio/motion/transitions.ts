import type { Transition } from 'motion/react'

export const snappy: Transition = { type: 'spring', stiffness: 560, damping: 44, mass: 0.9 }

export const popover = {
  initial: { opacity: 0, scale: 0.96, y: -4 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.1 } },
}

export const iconSwap = {
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.5 },
}
