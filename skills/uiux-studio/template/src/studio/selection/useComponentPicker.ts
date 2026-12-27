import { useRef, useState, type MouseEvent } from 'react'
import { componentsAt, elementAt, type ComponentInstance } from './componentTree'
import { useComponentSelection } from './ComponentSelection'

export interface ComponentPickerOptions {
  nodeId: string
  selected: boolean
  screenPath?: string
}

export function useComponentPicker({ nodeId, selected, screenPath }: ComponentPickerOptions) {
  const { picked, pick } = useComponentSelection()
  const [hovered, setHovered] = useState<Element>()
  const selectedOnPress = useRef(false)

  const resolve = (element: Element | undefined) =>
    element?.isConnected ? componentsAt(element, screenPath) : []

  const current: ComponentInstance | undefined =
    selected && picked?.nodeId === nodeId ? resolve(picked.element)[picked.depth] : undefined
  const candidate = selected ? resolve(hovered).at(-1) : undefined

  const handlers = {
    onPointerDownCapture: () => {
      selectedOnPress.current = selected
    },
    onPointerMove: (event: MouseEvent<HTMLElement>) => {
      if (!selected || event.buttons !== 0) return
      setHovered(elementAt(event.currentTarget, event.clientX, event.clientY))
    },
    onPointerLeave: () => setHovered(undefined),
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (!selectedOnPress.current) return
      const element = elementAt(event.currentTarget, event.clientX, event.clientY)
      const depth = resolve(element).length - 1
      pick(element && depth >= 0 ? { nodeId, element, depth } : undefined)
    },
  }

  const isSame = candidate?.elements[0] === current?.elements[0]
  return { current, candidate: isSame ? undefined : candidate, handlers }
}
