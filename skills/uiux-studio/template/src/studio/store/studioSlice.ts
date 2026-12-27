import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { project } from '../registry/project'
import type { ThemeId } from '../sdk'

export interface Point {
  x: number
  y: number
}

export type CanvasKind = 'canvas' | 'prototype'
export type CanvasTool = 'select' | 'interact'

export interface StudioState {
  theme: ThemeId
  localeId: string
  platformId: string
  resolutionIds: Record<string, string>
  positions: Record<string, Record<string, Point>>
  sidebarOpen: boolean
  tools: Record<CanvasKind, CanvasTool>
}

export const initialStudioState: StudioState = {
  theme: 'light',
  localeId: project.locales[0]?.id ?? 'en',
  platformId: project.platforms[0]?.id ?? 'web',
  resolutionIds: {},
  positions: {},
  sidebarOpen: true,
  tools: { canvas: 'select', prototype: 'interact' },
}

export const studioSlice = createSlice({
  name: 'studio',
  initialState: initialStudioState,
  reducers: {
    themeToggled(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
    localeSelected(state, { payload }: PayloadAction<string>) {
      state.localeId = payload
    },
    platformSelected(state, { payload }: PayloadAction<string>) {
      state.platformId = payload
    },
    resolutionSelected(
      state,
      { payload }: PayloadAction<{ platformId: string; resolutionId: string }>,
    ) {
      state.resolutionIds[payload.platformId] = payload.resolutionId
    },
    nodeMoved(
      state,
      { payload }: PayloadAction<{ canvasId: string; nodeId: string; position: Point }>,
    ) {
      const canvas = (state.positions[payload.canvasId] ??= {})
      canvas[payload.nodeId] = payload.position
    },
    layoutReset(state, { payload }: PayloadAction<string>) {
      delete state.positions[payload]
    },
    toolSelected(state, { payload }: PayloadAction<{ kind: CanvasKind; tool: CanvasTool }>) {
      state.tools[payload.kind] = payload.tool
    },
    sidebarToggled(state) {
      state.sidebarOpen = !state.sidebarOpen
    },
  },
})

export const studioActions = studioSlice.actions
