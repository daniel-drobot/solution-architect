import {
  Background,
  BackgroundVariant,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useNodesInitialized,
  useReactFlow,
  useViewportStore,
  type Edge,
  type OnNodeDrag,
  type OnNodesChange,
} from '@xyflow/react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useComponentSelection } from '../selection/ComponentSelection'
import { useStudio } from '../store/store'
import { CanvasControls } from './CanvasControls'
import { DeviceFrame } from './DeviceFrame'
import { FlowEdge } from './FlowEdge'
import type { StudioNode } from './nodes'
import { RowHeading } from './RowHeading'
import { StoryFrame } from './StoryFrame'
import { useCanvasEntrance } from './useCanvasEntrance'
import { fitOptions } from './viewport'

const nodeTypes = { row: RowHeading, frame: StoryFrame, device: DeviceFrame }
const edgeTypes = { flow: FlowEdge }
const MAX_LABEL_SCALE = 6
const noEdges: Edge[] = []

export interface CanvasStageProps {
  label: string
  nodes: StudioNode[]
  edges?: Edge[]
  onNodesChange: OnNodesChange<StudioNode>
  onNodeDragStop?: OnNodeDrag<StudioNode>
  onResetLayout?: () => void
  cullOffscreen?: boolean
  maxFitZoom?: number
  children?: ReactNode
}

function Stage({
  label,
  nodes,
  edges = noEdges,
  onNodesChange,
  onNodeDragStop,
  onResetLayout,
  cullOffscreen = false,
  maxFitZoom = 1,
  children,
}: CanvasStageProps) {
  const theme = useStudio((state) => state.theme)
  const { selecting, pick } = useComponentSelection()
  const zoom = useViewportStore((state) => state.transform[2])
  const initialized = useNodesInitialized()
  const { fitView } = useReactFlow()
  const [ready, setReady] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!initialized || ready) return
    void fitView({ ...fitOptions, maxZoom: maxFitZoom }).then(() => setReady(true))
  }, [initialized, ready, fitView, maxFitZoom])

  useCanvasEntrance(stage, ready)

  return (
    <div
      ref={stage}
      data-canvas-stage
      data-ready={ready}
      className="h-full opacity-0 data-[ready=true]:opacity-100"
      style={{ '--studio-label-scale': Math.min(1 / zoom, MAX_LABEL_SCALE) } as CSSProperties}
    >
      <ReactFlow
        aria-label={label}
        forceColorMode={theme}
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onNodeDragStop={onNodeDragStop}
        onlyRenderVisibleElements={cullOffscreen && ready}
        minZoom={0.05}
        maxZoom={4}
        panOnScroll
        zoomOnDoubleClick={false}
        nodesDraggable={selecting}
        elementsSelectable={selecting}
        onPaneClick={() => pick(undefined)}
        nodesConnectable={false}
        edgesFocusable={false}
        deleteKeyCode={null}
        selectionKeyCode={null}
        multiSelectionKeyCode={null}
      >
        <Background
          id="dots"
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.5}
          color="var(--studio-dots)"
        />
        <Background
          id="crosses"
          variant={BackgroundVariant.Cross}
          gap={240}
          size={12}
          color="var(--studio-pencil)"
          bgColor="transparent"
        />
        {onResetLayout && (
          <MiniMap
            style={{ width: 148, height: 96 }}
            pannable
            zoomable
            ariaLabel="Canvas overview"
            className="overflow-hidden rounded-xl shadow-studio-float max-[900px]:hidden"
          />
        )}
        <CanvasControls onResetLayout={onResetLayout} maxFitZoom={maxFitZoom} />
        {children}
      </ReactFlow>
    </div>
  )
}

export function CanvasStage(props: CanvasStageProps) {
  return (
    <ReactFlowProvider>
      <Stage {...props} />
    </ReactFlowProvider>
  )
}
