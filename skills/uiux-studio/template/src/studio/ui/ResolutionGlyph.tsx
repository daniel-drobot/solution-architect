import type { Resolution } from '../sdk'

const LONGEST_SIDE = 18

export function ResolutionGlyph({ width, height }: Resolution) {
  const scale = LONGEST_SIDE / Math.max(width, height)
  return (
    <span aria-hidden className="grid size-5 shrink-0 place-items-center">
      <span
        className="rounded-[3px] border-[1.5px] border-studio-line-strong"
        style={{ width: width * scale, height: height * scale }}
      />
    </span>
  )
}
