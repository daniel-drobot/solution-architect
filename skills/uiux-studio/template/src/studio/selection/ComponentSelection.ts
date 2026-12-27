import { createContext, use } from 'react'
import type { CanvasTool } from '../store/studioSlice'

export interface PickedComponent {
  nodeId: string
  element: Element
  depth: number
}

export interface ComponentSelection {
  selecting: boolean
  changeTool: ((tool: CanvasTool) => void) | undefined
  picked: PickedComponent | undefined
  pick: (component: PickedComponent | undefined) => void
}

export const ComponentSelectionContext = createContext<ComponentSelection | null>(null)

export function useComponentSelection() {
  const selection = use(ComponentSelectionContext)
  if (!selection) throw new Error('useComponentSelection must be used on a canvas')
  return selection
}
