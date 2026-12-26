import type { ComponentType, ReactNode } from 'react'
import type { DesignTokens } from './tokens'

export type SectionId = 'system' | 'ui-kit' | 'design' | 'prototype'
export type CanvasSectionId = Exclude<SectionId, 'prototype'>

export interface Locale {
  id: string
  label: string
  dir: 'ltr' | 'rtl'
}

export interface Resolution {
  id: string
  label: string
  width: number
  height: number
}

export interface Platform {
  id: string
  label: string
  chrome: 'browser' | 'phone' | 'window'
  resolutions: Resolution[]
  defaultResolution: string
}

export interface ComponentStory {
  kind: 'component'
  title: string
  description?: string
  width: number | 'viewport'
  layout?: 'row' | 'stack'
  variants: Record<string, () => ReactNode>
}

export interface ScreenStory {
  kind: 'screen'
  title: string
  description?: string
  states: Record<string, () => ReactNode>
}

export type Story = ComponentStory | ScreenStory

export interface CanvasItem {
  id: string
  ref: string
  state?: string
}

export interface CanvasRow {
  title: string
  note?: string
  items: CanvasItem[]
}

export interface CanvasLink {
  from: string
  to: string
  label: string
}

export interface CanvasDefinition {
  id: string
  section: CanvasSectionId
  platform?: string
  group: string
  title: string
  order?: number
  rows: CanvasRow[]
  links?: CanvasLink[]
}

export interface PrototypeAppProps {
  deviceId: string
}

export interface PrototypeDevice {
  id: string
  title: string
  platform: string
  App: ComponentType<PrototypeAppProps>
}

export interface PrototypeDefinition {
  id: string
  platform?: string
  group: string
  title: string
  order?: number
  hint: string
  StateProvider: ComponentType<{ children: ReactNode }>
  devices: PrototypeDevice[]
}

export interface StudioProject {
  name: string
  locales: Locale[]
  platforms: Platform[]
  tokens: DesignTokens
}
