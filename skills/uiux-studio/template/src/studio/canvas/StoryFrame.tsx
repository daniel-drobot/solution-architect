import { Handle, Position, type NodeProps } from '@xyflow/react'
import { memo } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import { StoryContent } from '../preview/StoryContent'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import { isFoundation, screenPath } from '../registry/stories'
import { ComponentOutline } from '../selection/ComponentOutline'
import { useComponentPicker } from '../selection/useComponentPicker'
import { ErrorBoundary } from './ErrorBoundary'
import { FrameHeader } from './FrameHeader'
import type { FrameNode } from './nodes'
import { SelectionMarks } from './SelectionMarks'
import { StoryVariants } from './StoryVariants'

export const StoryFrame = memo(function StoryFrame({ id, data, selected }: NodeProps<FrameNode>) {
  const environment = usePreviewEnvironment(data.platform)
  const { story, state } = data
  const { current, candidate, handlers } = useComponentPicker({
    nodeId: id,
    selected,
    screenPath: screenPath(data.ref, story),
  })
  const outlines = (
    <>
      {candidate && <ComponentOutline instance={candidate} tone="hovered" />}
      {current && <ComponentOutline instance={current} tone="selected" />}
    </>
  )

  if (story.kind === 'component') {
    return (
      <article
        {...handlers}
        data-frame
        data-selected={selected}
        className="group/frame relative rounded-2xl"
      >
        <FrameHeader title={story.title} />
        <div className="nodrag nopan">
          <StoryVariants
            story={story}
            environment={environment}
            foundation={isFoundation(data.ref)}
          />
        </div>
        {selected && !current && <SelectionMarks />}
        {outlines}
      </article>
    )
  }

  const { width, height } = environment.resolution
  const render = state === undefined ? undefined : story.states[state]
  return (
    <article {...handlers} data-frame data-selected={selected} className="group/frame relative">
      <FrameHeader title={story.title} detail={state} />
      <Handle
        type="target"
        position={Position.Left}
        className="invisible"
        style={{ top: height / 2 }}
      />
      <div inert className="overflow-hidden bg-studio-panel shadow-studio-frame">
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
      {selected && !current && <SelectionMarks size={`${width} × ${height}`} />}
      {outlines}
    </article>
  )
})
