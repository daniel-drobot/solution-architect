import { Handle, Position, type NodeProps } from '@xyflow/react'
import { memo } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import { StoryContent } from '../preview/StoryContent'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import { isFoundation, screenPath } from '../registry/stories'
import { ComponentOutlines } from '../selection/ComponentOutlines'
import { useComponentSelection } from '../selection/ComponentSelection'
import { useComponentPicker } from '../selection/useComponentPicker'
import { ErrorBoundary } from './ErrorBoundary'
import { FrameHeader } from './FrameHeader'
import type { FrameNode } from './nodes'
import { SelectionMarks } from './SelectionMarks'
import { StoryVariants } from './StoryVariants'

export const StoryFrame = memo(function StoryFrame({ id, data, selected }: NodeProps<FrameNode>) {
  const { selecting } = useComponentSelection()
  const environment = usePreviewEnvironment(data.platform)
  const { story, state } = data
  const { current, candidate, handlers } = useComponentPicker({
    nodeId: id,
    active: selecting,
    screenPath: screenPath(data.ref, story),
  })
  const marked = selected && selecting
  const foundation = isFoundation(data.ref)

  if (story.kind === 'component') {
    return (
      <article
        {...handlers}
        data-frame
        data-selected={marked}
        className="group/frame relative rounded-2xl"
      >
        <FrameHeader title={story.title} />
        <div
          inert={selecting && !foundation}
          className={selecting && !foundation ? undefined : 'nodrag nopan pointer-events-auto'}
        >
          <StoryVariants story={story} environment={environment} foundation={foundation} />
        </div>
        {marked && !current && <SelectionMarks />}
        <ComponentOutlines current={marked ? current : undefined} candidate={candidate} />
      </article>
    )
  }

  const { width, height } = environment.resolution
  const render = state === undefined ? undefined : story.states[state]
  return (
    <article {...handlers} data-frame data-selected={marked} className="group/frame relative">
      <FrameHeader title={story.title} detail={state} />
      <Handle
        type="target"
        position={Position.Left}
        className="invisible"
        style={{ top: height / 2 }}
      />
      <div
        inert={selecting}
        className={`overflow-hidden bg-studio-panel shadow-studio-frame ${selecting ? '' : 'nodrag nopan nowheel pointer-events-auto cursor-default'}`}
      >
        <ErrorBoundary label={story.title}>
          <PreviewSurface environment={environment} mode="screen">
            {render && <StoryContent render={render} />}
          </PreviewSurface>
        </ErrorBoundary>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="invisible"
        style={{ top: height / 2 }}
      />
      {marked && !current && <SelectionMarks size={`${width} × ${height}`} />}
      <ComponentOutlines current={marked ? current : undefined} candidate={candidate} />
    </article>
  )
})
