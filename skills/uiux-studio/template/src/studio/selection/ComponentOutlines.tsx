import { ComponentOutline } from './ComponentOutline'
import type { ComponentInstance } from './componentTree'

export interface ComponentOutlinesProps {
  current: ComponentInstance | undefined
  candidate: ComponentInstance | undefined
}

export function ComponentOutlines({ current, candidate }: ComponentOutlinesProps) {
  return (
    <>
      {candidate && <ComponentOutline instance={candidate} tone="hovered" />}
      {current && <ComponentOutline instance={current} tone="selected" />}
    </>
  )
}
