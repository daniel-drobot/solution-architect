import { createContext } from 'react'
import type { ReactReduxContextValue } from 'react-redux'
import type { StudioState } from './studioSlice'

export interface StudioRootState {
  studio: StudioState
}

export const StudioStoreContext = createContext<ReactReduxContextValue<StudioRootState> | null>(
  null,
)
