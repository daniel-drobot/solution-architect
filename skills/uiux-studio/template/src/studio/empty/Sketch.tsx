import type { ReactNode } from 'react'

export interface SketchProps {
  guides: string[]
  fills?: ReactNode
  children: ReactNode
}

export function Sketch({ guides, fills, children }: SketchProps) {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden className="w-full max-w-md">
      <g data-pencil className="stroke-studio-pencil">
        {guides.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
      <g data-fill className="fill-studio-mark">
        {fills}
      </g>
      <g data-ink strokeWidth="1.75" strokeLinecap="round" className="stroke-studio-ink">
        {children}
      </g>
    </svg>
  )
}
