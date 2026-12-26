import type { StudioNode } from './nodes'

export interface Spacing {
  columnGap: number
  rowGap: number
  headingHeight: number
}

export const componentSpacing: Spacing = { columnGap: 64, rowGap: 96, headingHeight: 172 }
export const screenSpacing: Spacing = { columnGap: 160, rowGap: 200, headingHeight: 260 }
export const flowSpacing: Spacing = { ...screenSpacing, columnGap: 440 }

export function arrange(nodes: StudioNode[], spacing: Spacing): StudioNode[] {
  const rowCount = Math.max(0, ...nodes.map(({ data }) => data.row + 1))
  const placed = new Map<string, { x: number; y: number }>()
  let top = 0

  for (let row = 0; row < rowCount; row += 1) {
    const members = nodes.filter(({ data }) => data.row === row)
    const hasHeading = members.some(({ type }) => type === 'row')
    const frameTop = top + (hasHeading ? spacing.headingHeight : 0)
    let left = 0
    let height = 0
    for (const node of members) {
      if (node.type === 'row') {
        placed.set(node.id, { x: 0, y: frameTop - (node.measured?.height ?? 0) })
      } else {
        placed.set(node.id, { x: left, y: frameTop })
        left += (node.measured?.width ?? 0) + spacing.columnGap
        height = Math.max(height, node.measured?.height ?? 0)
      }
    }
    top = frameTop + height + spacing.rowGap
  }

  return nodes.map((node) => {
    const position = placed.get(node.id)
    if (!position || node.data.moved) return node
    if (position.x === node.position.x && position.y === node.position.y) return node
    return { ...node, position }
  })
}
