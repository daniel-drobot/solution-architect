import type {
  CanvasDefinition,
  ComponentStory,
  Platform,
  PrototypeDefinition,
  ScreenStory,
  StudioProject,
} from './model'
import type { DesignTokens } from './tokens'

export const defineProject = (project: StudioProject) => project
export const definePlatform = (platform: Platform) => platform
export const defineTokens = <T extends DesignTokens>(tokens: T) => tokens
export const defineCanvas = (canvas: CanvasDefinition) => canvas
export const definePrototype = (prototype: PrototypeDefinition) => prototype

export const defineComponent = (story: Omit<ComponentStory, 'kind'>): ComponentStory => ({
  kind: 'component',
  ...story,
})

export const defineScreen = (story: Omit<ScreenStory, 'kind'>): ScreenStory => ({
  kind: 'screen',
  ...story,
})
