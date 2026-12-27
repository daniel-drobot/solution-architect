import { createContext, use } from 'react'

export interface PickedComponent {
  nodeId: string
  element: Element
  depth: number
}

export interface ComponentSelection {
  picked: PickedComponent | undefined
  pick: (component: PickedComponent | undefined) => void
}

export const ComponentSelectionContext = createContext<ComponentSelection | null>(null)

export function useComponentSelection() {
  const selection = use(ComponentSelectionContext)
  if (!selection) throw new Error('useComponentSelection must be used on a design canvas')
  return selection
}
