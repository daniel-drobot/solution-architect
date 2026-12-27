export interface ComponentSource {
  name: string
  path: string
}

export interface ComponentInstance {
  source: ComponentSource
  props: Record<string, unknown>
  elements: Element[]
}

interface Fiber {
  type: unknown
  elementType: unknown
  stateNode: unknown
  memoizedProps: Record<string, unknown> | null
  return: Fiber | null
  child: Fiber | null
  sibling: Fiber | null
}

const FIBER_KEY = '__reactFiber$'

function fiberOf(element: Element): Fiber | null {
  const key = Object.keys(element).find((name) => name.startsWith(FIBER_KEY))
  return key ? (element as unknown as Record<string, Fiber>)[key]! : null
}

function sourceOf({ type, elementType }: Fiber): ComponentSource | undefined {
  for (const candidate of [type, elementType]) {
    if (candidate && (typeof candidate === 'function' || typeof candidate === 'object')) {
      const { studioSource } = candidate as { studioSource?: ComponentSource }
      if (studioSource) return studioSource
    }
  }
  return undefined
}

function outerElements(fiber: Fiber): Element[] {
  const found: Element[] = []
  for (let child = fiber.child; child; child = child.sibling) {
    if (child.stateNode instanceof Element) found.push(child.stateNode)
    else found.push(...outerElements(child))
  }
  return found
}

export function componentsAt(element: Element, screenPath?: string): ComponentInstance[] {
  const chain: ComponentInstance[] = []
  const preview = element.closest('[data-preview]')
  for (let fiber = fiberOf(element); fiber && fiber.stateNode !== preview; fiber = fiber.return) {
    const source = sourceOf(fiber)
    if (source && source.path !== screenPath) {
      chain.unshift({ source, props: fiber.memoizedProps ?? {}, elements: outerElements(fiber) })
    }
  }
  return chain
}

export function elementAt(container: HTMLElement, x: number, y: number): Element | undefined {
  const inert = [...container.querySelectorAll<HTMLElement>('[inert]')]
  for (const element of inert) element.inert = false
  const hit = document
    .elementsFromPoint(x, y)
    .find((element) => container.contains(element) && element.closest('[data-preview]'))
  for (const element of inert) element.inert = true
  return hit
}
