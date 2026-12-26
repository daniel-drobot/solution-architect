import type { Edge, Node } from '@xyflow/react'
import type { LoadedCanvas } from '../registry/stories'
import type { PrototypeDefinition, PrototypeDevice, Story } from '../sdk'
import type { Point } from '../store/studioSlice'

interface Cell extends Record<string, unknown> {
  row: number
  moved: boolean
}

export type RowNode = Node<Cell & { title: string; note?: string }, 'row'>
export type FrameNode = Node<
  Cell & { ref: string; story: Story; state?: string; platform?: string },
  'frame'
>
export type DeviceNode = Node<Cell & { device: PrototypeDevice }, 'device'>
export type StudioNode = RowNode | FrameNode | DeviceNode

const origin = { x: 0, y: 0 }

export function createCanvasNodes(
  { definition, stories }: LoadedCanvas,
  saved: Record<string, Point>,
): StudioNode[] {
  return definition.rows.flatMap(({ title, note, items }, row) => {
    const heading: RowNode = {
      id: `row:${row}`,
      type: 'row',
      position: origin,
      data: { row, moved: false, title, note },
      draggable: false,
      selectable: false,
      focusable: false,
    }
    const frames = items.flatMap((item): FrameNode[] => {
      const story = stories.get(item.ref)
      if (!story) return []
      const position = saved[item.id]
      return [
        {
          id: item.id,
          type: 'frame',
          position: position ?? origin,
          dragHandle: story.kind === 'component' ? '.frame-handle' : undefined,
          data: {
            row,
            moved: position !== undefined,
            ref: item.ref,
            state: item.state,
            platform: definition.platform,
            story,
          },
        },
      ]
    })
    return [heading, ...frames]
  })
}

export const createCanvasEdges = ({ definition }: LoadedCanvas): Edge[] =>
  (definition.links ?? []).map(({ from, to, label }) => ({
    id: `${from}-${to}`,
    source: from,
    target: to,
    label,
    type: 'flow',
  }))

export const createDeviceNodes = ({ devices }: PrototypeDefinition): StudioNode[] =>
  devices.map((device) => ({
    id: device.id,
    type: 'device',
    position: origin,
    data: { row: 0, moved: false, device },
    draggable: false,
    selectable: false,
    focusable: false,
  }))
