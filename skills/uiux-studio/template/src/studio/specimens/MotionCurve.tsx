import { Play } from 'lucide-react'
import { useRef } from 'react'
import { CustomEase, gsap, useGSAP } from '../motion/gsap'
import { Tooltip } from '../ui/Tooltip'
import type { MotionToken } from './motionToken'

const SIZE = 120
const TRACK = 'calc(100% - 24px)'

export interface MotionCurveProps {
  name: string
  value: string
  token: MotionToken
}

export function MotionCurve({ name, value, token }: MotionCurveProps) {
  const root = useRef<HTMLDivElement>(null)
  const { contextSafe } = useGSAP({ scope: root })
  const [x1, y1, x2, y2] = token.bezier
  const curve = `M0 ${SIZE}C${x1 * SIZE} ${(1 - y1) * SIZE} ${x2 * SIZE} ${(1 - y2) * SIZE} ${SIZE} 0`

  const play = contextSafe(() => {
    const ease = CustomEase.create(`token-${name}`, `M0,0 C${x1},${y1} ${x2},${y2} 1,1`)
    gsap
      .timeline({ defaults: { duration: token.seconds, overwrite: true } })
      .fromTo('[data-runner]', { left: 0 }, { left: TRACK, ease }, 0)
      .fromTo('[data-curve]', { drawSVG: 0 }, { drawSVG: '100%', ease: 'none' }, 0)
  })

  return (
    <div ref={root} className="grid w-60 gap-3 rounded-xl p-4 inset-ring inset-ring-studio-line">
      <div className="flex items-start justify-between">
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          fill="none"
          aria-hidden
          className="overflow-visible"
        >
          <path d={`M0 ${SIZE}H${SIZE}M0 0H${SIZE}`} className="stroke-studio-pencil" />
          <path d={curve} className="stroke-studio-line-strong" />
          <path
            data-curve
            d={curve}
            strokeWidth="2.5"
            strokeLinecap="round"
            className="stroke-studio-mark"
          />
        </svg>
        <button
          type="button"
          aria-label={`Play ${name}`}
          className="group/tip relative grid size-9 place-items-center rounded-[10px] bg-studio-ink text-studio-on-ink transition-opacity hover:opacity-85"
          onClick={play}
        >
          <Play size={14} fill="currentColor" aria-hidden />
          <Tooltip label={`Play ${name}`} side="top" align="end" />
        </button>
      </div>
      <div className="relative h-6 rounded-full bg-studio-hover">
        <span data-runner className="absolute left-0 size-6 rounded-full bg-studio-mark" />
      </div>
      <div className="grid gap-0.5">
        <span className="font-semibold">{name}</span>
        <span className="text-xs text-studio-muted">{value}</span>
      </div>
    </div>
  )
}
