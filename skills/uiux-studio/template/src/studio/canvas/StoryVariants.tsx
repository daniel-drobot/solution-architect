import { PreviewSurface } from '../preview/PreviewSurface'
import { StoryContent } from '../preview/StoryContent'
import type { ComponentStory } from '../sdk'
import type { PreviewEnvironment } from '../sdk/preview'
import { ErrorBoundary } from './ErrorBoundary'

export interface StoryVariantsProps {
  story: ComponentStory
  environment: PreviewEnvironment
  foundation: boolean
}

export function StoryVariants({ story, environment, foundation }: StoryVariantsProps) {
  const fullWidth = story.width === 'viewport'
  const width = story.width === 'viewport' ? environment.resolution.width : story.width
  const stacked = story.layout === 'stack'

  return (
    <div
      className="box-content grid gap-5 rounded-2xl bg-studio-panel p-6 text-ui text-studio-ink shadow-studio-frame"
      style={fullWidth ? undefined : { width }}
    >
      {story.description && <p className="max-w-prose text-studio-muted">{story.description}</p>}
      <div className={`flex gap-6 ${stacked ? 'flex-col' : 'flex-wrap items-start'}`}>
        {Object.entries(story.variants).map(([name, render]) => (
          <section
            key={name}
            data-variant={name === 'default' ? undefined : name}
            className={`grid min-w-0 gap-2 ${stacked ? '' : 'only:flex-1'}`}
          >
            {name !== 'default' && <h3 className="text-xs text-studio-muted">{name}</h3>}
            {foundation ? (
              render()
            ) : (
              <ErrorBoundary label={name}>
                <PreviewSurface
                  environment={environment}
                  mode="component"
                  padded={!fullWidth}
                  width={stacked ? width : 'fit-content'}
                >
                  <StoryContent render={render} />
                </PreviewSurface>
              </ErrorBoundary>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
