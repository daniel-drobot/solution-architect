import { useState, type MouseEvent } from 'react'
import { componentsAt, elementAt } from './componentTree'
import { useComponentSelection } from './ComponentSelection'

export interface ComponentPickerOptions {
  nodeId: string
  active: boolean
  screenPath?: string
}

export function useComponentPicker({ nodeId, active, screenPath }: ComponentPickerOptions) {
  const { picked, pick } = useComponentSelection()
  const [hovered, setHovered] = useState<Element>()

  const resolve = (element: Element | undefined) =>
    active && element?.isConnected ? componentsAt(element, screenPath) : []

  const current = picked?.nodeId === nodeId ? resolve(picked.element)[picked.depth] : undefined
  const candidate = resolve(hovered).at(-1)

  const handlers = {
    onPointerMove: (event: MouseEvent<HTMLElement>) => {
      if (!active || event.buttons !== 0) return
      setHovered(elementAt(event.currentTarget, event.clientX, event.clientY))
    },
    onPointerLeave: () => setHovered(undefined),
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (!active) return
      const element = elementAt(event.currentTarget, event.clientX, event.clientY)
      const depth = resolve(element).length - 1
      pick(element && depth >= 0 ? { nodeId, element, depth } : undefined)
    },
  }

  const isSame = candidate?.elements[0] === current?.elements[0]
  return { current, candidate: isSame ? undefined : candidate, handlers }
}
