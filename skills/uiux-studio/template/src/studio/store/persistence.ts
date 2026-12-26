import { project } from '../registry/project'
import { initialStudioState, type StudioState } from './studioSlice'

const STORAGE_KEY = `uiux-studio:${project.name}`

export function loadStudioState(): StudioState {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<StudioState>
    const state = { ...initialStudioState, ...saved }
    const localeExists = project.locales.some(({ id }) => id === state.localeId)
    const platformExists = project.platforms.some(({ id }) => id === state.platformId)
    return {
      ...state,
      localeId: localeExists ? state.localeId : initialStudioState.localeId,
      platformId: platformExists ? state.platformId : initialStudioState.platformId,
    }
  } catch {
    return initialStudioState
  }
}

export function saveStudioState(state: StudioState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    console.warn('Studio preferences could not be saved')
  }
}
