import type { ComponentInstance } from './componentTree'

const MAX_VALUE_LENGTH = 40
const MAX_TEXT_LENGTH = 60

export function textOf({ elements }: ComponentInstance): string | undefined {
  const text = elements
    .map((element) =>
      element instanceof HTMLElement ? element.innerText : (element.textContent ?? ''),
    )
    .join(' ')
    .replaceAll(/\s+/g, ' ')
    .trim()
  return text && text.length <= MAX_TEXT_LENGTH ? text : undefined
}

export function plainProps({ props }: ComponentInstance) {
  return Object.entries(props).flatMap(([name, value]) => {
    if (name === 'children' || name === 'className') return []
    const plain =
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      (typeof value === 'string' && value.length <= MAX_VALUE_LENGTH)
    return plain ? [{ name, value: String(value) }] : []
  })
}
