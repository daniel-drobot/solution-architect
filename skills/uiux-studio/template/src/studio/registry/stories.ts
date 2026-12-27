import type { CanvasDefinition, Story } from '../sdk'
import { foundationStories } from '../specimens/foundations'

const PROJECT_ROOT = '/src/project/'
const MAX_SCREENS_PER_CANVAS = 8

const storyModules = import.meta.glob<Story>('/src/project/**/*.stories.tsx', { import: 'default' })

export interface LoadedCanvas {
  definition: CanvasDefinition
  stories: Map<string, Story>
}

export const isFoundation = (ref: string) => ref in foundationStories

export const sourcePath = (ref: string) => `${PROJECT_ROOT.slice(1)}${ref}.tsx`

export const screenPath = (ref: string, story: Story) =>
  story.kind === 'screen' ? sourcePath(ref) : undefined

async function loadStory(ref: string): Promise<Story> {
  const foundation = foundationStories[ref]
  if (foundation) return foundation
  const path = `${PROJECT_ROOT}${ref}.stories.tsx`
  const loadModule = storyModules[path]
  if (!loadModule) throw new Error(`No story file at ${path.slice(1)}`)
  return loadModule()
}

function validate({ definition, stories }: LoadedCanvas) {
  const items = definition.rows.flatMap((row) => row.items)
  const ids = new Set(items.map(({ id }) => id))
  if (ids.size !== items.length) throw new Error('Item ids must be unique within a canvas')

  for (const item of items) {
    const story = stories.get(item.ref)
    if (story?.kind === 'screen' && !(item.state && item.state in story.states)) {
      throw new Error(
        `"${item.id}" needs a state of ${item.ref}: ${Object.keys(story.states).join(', ')}`,
      )
    }
  }

  for (const link of definition.links ?? []) {
    if (!ids.has(link.from) || !ids.has(link.to)) {
      throw new Error(`Link "${link.label}" points to an item that is not on this canvas`)
    }
  }

  const screenCount = items.filter(({ ref }) => stories.get(ref)?.kind === 'screen').length
  if (screenCount > MAX_SCREENS_PER_CANVAS) {
    throw new Error(
      `${screenCount} screens on one canvas. Split it so each has ${MAX_SCREENS_PER_CANVAS} or fewer.`,
    )
  }
}

async function load(definition: CanvasDefinition): Promise<LoadedCanvas> {
  const refs = [...new Set(definition.rows.flatMap((row) => row.items.map(({ ref }) => ref)))]
  const entries = await Promise.all(refs.map(async (ref) => [ref, await loadStory(ref)] as const))
  const canvas = { definition, stories: new Map(entries) }
  validate(canvas)
  return canvas
}

const cache = new WeakMap<CanvasDefinition, Promise<LoadedCanvas>>()

export function loadCanvas(definition: CanvasDefinition) {
  const cached = cache.get(definition)
  if (cached) return cached
  const pending = load(definition)
  cache.set(definition, pending)
  return pending
}
