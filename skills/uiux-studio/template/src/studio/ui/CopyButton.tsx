import { Check, Copy, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { iconSwap } from '../motion/transitions'

type CopyStatus = 'idle' | 'copied' | 'failed'

const glyphs = { idle: Copy, copied: Check, failed: X }

export interface CopyButtonProps {
  label: string
  text: string
}

export function CopyButton({ label, text }: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const Glyph = glyphs[status]
  const labels = { idle: label, copied: 'Copied', failed: 'Copy failed' }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      className="flex h-9 items-center justify-center gap-2 rounded-[10px] bg-studio-ink px-3.5 font-semibold whitespace-nowrap text-studio-on-ink transition-opacity hover:opacity-85"
      onClick={() => void copy()}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={status} {...iconSwap}>
          <Glyph size={15} aria-hidden />
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite">{labels[status]}</span>
    </motion.button>
  )
}
