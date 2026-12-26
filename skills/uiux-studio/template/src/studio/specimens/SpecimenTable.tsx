import type { ReactNode } from 'react'

export function SpecimenTable({ children }: { children: ReactNode }) {
  return (
    <div className="grid divide-y divide-studio-line *:py-3 *:first:pt-0 *:last:pb-0">
      {children}
    </div>
  )
}
