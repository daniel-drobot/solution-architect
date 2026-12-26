import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { project } from '../registry/project'
import type { ThemeId } from '../sdk'

export interface Point {
  x: number
  y: number
}

export interface StudioState {
  theme: ThemeId
  localeId: string
  platformId: string
  resolutionIds: Record<string, string>
  positions: Record<string, Record<string, Point>>
  sidebarOpen: boolean
}

export const initialStudioState: StudioState = {
  theme: 'light',
  localeId: project.locales[0]?.id ?? 'en',
  platformId: project.platforms[0]?.id ?? 'web',
  resolutionIds: {},
  positions: {},
  sidebarOpen: true,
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
    sidebarToggled(state) {
      state.sidebarOpen = !state.sidebarOpen
    },
  },
})

export const studioActions = studioSlice.actions
