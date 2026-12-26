export type Bezier = [number, number, number, number]

export interface MotionToken {
  seconds: number
  bezier: Bezier
}

const keywords: Record<string, Bezier> = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  'ease-in': [0.42, 0, 1, 1],
  'ease-out': [0, 0, 0.58, 1],
  'ease-in-out': [0.42, 0, 0.58, 1],
}

export function parseMotionToken(value: string): MotionToken | null {
  const match = /^([\d.]+)(ms|s)\s+(.+)$/.exec(value.trim())
  if (!match) return null
  const [, amount, unit, easing = ''] = match
  const seconds = Number(amount) / (unit === 'ms' ? 1000 : 1)
  const points = /^cubic-bezier\(([^)]+)\)$/.exec(easing)?.[1]?.split(',').map(Number)
  const bezier =
    points?.length === 4 && points.every(Number.isFinite) ? (points as Bezier) : keywords[easing]
  return bezier ? { seconds, bezier } : null
}
