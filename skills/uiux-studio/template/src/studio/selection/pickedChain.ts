import { componentsAt, type ComponentInstance } from './componentTree'
import type { PickedComponent } from './ComponentSelection'

export function pickedChain(
  picked: PickedComponent | undefined,
  nodeId: string,
  screenPath?: string,
): ComponentInstance[] {
  if (picked?.nodeId !== nodeId || !picked.element.isConnected) return []
  return componentsAt(picked.element, screenPath)
}
