import { configureStore } from '@reduxjs/toolkit'
import { createContext } from 'react'
import { createDispatchHook, createSelectorHook, type ReactReduxContextValue } from 'react-redux'
import { loadStudioState, saveStudioState } from './persistence'
import { studioSlice, type StudioState } from './studioSlice'

export const studioStore = configureStore({
  reducer: { studio: studioSlice.reducer },
  preloadedState: { studio: loadStudioState() },
  devTools: { name: 'UIUX Studio' },
})

studioStore.subscribe(() => saveStudioState(studioStore.getState().studio))

type RootState = ReturnType<typeof studioStore.getState>

export const StudioStoreContext = createContext<ReactReduxContextValue<RootState> | null>(null)

const useRootSelector = createSelectorHook(StudioStoreContext).withTypes<RootState>()

export const useStudioDispatch =
  createDispatchHook(StudioStoreContext).withTypes<typeof studioStore.dispatch>()

export const useStudio = <Selected>(selector: (state: StudioState) => Selected) =>
  useRootSelector((state) => selector(state.studio))
