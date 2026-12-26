import { Handle, Position, type NodeProps } from '@xyflow/react'
import { memo } from 'react'
import { PreviewSurface } from '../preview/PreviewSurface'
import { StoryContent } from '../preview/StoryContent'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import { isFoundation } from '../registry/stories'
import { ErrorBoundary } from './ErrorBoundary'
import { FrameHeader } from './FrameHeader'
import type { FrameNode } from './nodes'
import { SelectionMarks } from './SelectionMarks'
import { StoryVariants } from './StoryVariants'

export const StoryFrame = memo(function StoryFrame({ data, selected }: NodeProps<FrameNode>) {
  const environment = usePreviewEnvironment(data.platform)
  const { story, state } = data

  if (story.kind === 'component') {
    return (
      <article data-frame data-selected={selected} className="group/frame relative rounded-2xl">
        <FrameHeader title={story.title} />
        <div className="nodrag nopan">
          <StoryVariants
            story={story}
            environment={environment}
            foundation={isFoundation(data.ref)}
          />
        </div>
        {selected && <SelectionMarks />}
      </article>
    )
  }

  const { width, height } = environment.resolution
  const render = state === undefined ? undefined : story.states[state]
  return (
    <article data-frame data-selected={selected} className="group/frame relative">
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
      {selected && <SelectionMarks size={`${width} × ${height}`} />}
    </article>
  )
})
