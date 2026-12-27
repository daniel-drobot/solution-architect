import { use, useState } from 'react'
import { isFoundation, loadCanvas } from '../registry/stories'
import type { CanvasDefinition } from '../sdk'
import { ComponentSelectionContext } from '../selection/ComponentSelection'
import { useCanvasSelection } from '../selection/useCanvasSelection'
import { useStudio, useStudioDispatch } from '../store/store'
import { studioActions } from '../store/studioSlice'
import { componentSpacing, flowSpacing, screenSpacing } from './arrange'
import { CanvasStage } from './CanvasStage'
import { FrameSelection } from './FrameSelection'
import { createCanvasEdges, createCanvasNodes, type FrameNode, type StudioNode } from './nodes'
import { useArrangedNodes } from './useArrangedNodes'

const noPositions = {}

const isSelectedFrame = (node: StudioNode): node is FrameNode =>
  node.type === 'frame' && node.selected === true

export function DesignCanvas({ definition }: { definition: CanvasDefinition }) {
  const canvas = use(loadCanvas(definition))
  const dispatch = useStudioDispatch()
  const saved = useStudio((state) => state.positions[definition.id]) ?? noPositions
  const [edges] = useState(() => createCanvasEdges(canvas))
  const hasScreens = [...canvas.stories.values()].some(({ kind }) => kind === 'screen')
  const isWide =
    hasScreens ||
    [...canvas.stories.values()].some(
      (story) => story.kind === 'component' && story.width === 'viewport',
    )
  const wideSpacing = edges.length > 0 ? flowSpacing : screenSpacing
  const { nodes, onNodesChange, resetLayout } = useArrangedNodes(
    () => createCanvasNodes(canvas, saved),
    isWide ? wideSpacing : componentSpacing,
  )
  const selected = nodes.find(isSelectedFrame)
  const hasProjectStories = [...canvas.stories.keys()].some((ref) => !isFoundation(ref))
  const selection = useCanvasSelection('canvas', hasProjectStories)

  return (
    <ComponentSelectionContext value={selection}>
      <CanvasStage
        label={`${definition.title} canvas`}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        cullOffscreen={hasScreens}
        onNodeDragStop={(_event, node) =>
          dispatch(
            studioActions.nodeMoved({
              canvasId: definition.id,
              nodeId: node.id,
              position: node.position,
            }),
          )
        }
        onResetLayout={() => {
          dispatch(studioActions.layoutReset(definition.id))
          resetLayout()
        }}
      >
        <FrameSelection node={selected} />
      </CanvasStage>
    </ComponentSelectionContext>
  )
}
