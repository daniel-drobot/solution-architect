import { configureStore } from '@reduxjs/toolkit'
import { createDispatchHook, createSelectorHook } from 'react-redux'
import { loadStudioState, saveStudioState } from './persistence'
import { StudioStoreContext, type StudioRootState } from './storeContext'
import { studioSlice, type StudioState } from './studioSlice'

export const studioStore = configureStore({
  reducer: { studio: studioSlice.reducer },
  preloadedState: { studio: loadStudioState() },
  devTools: { name: 'UIUX Studio' },
})

studioStore.subscribe(() => saveStudioState(studioStore.getState().studio))

const useRootSelector = createSelectorHook(StudioStoreContext).withTypes<StudioRootState>()

export const useStudioDispatch =
  createDispatchHook(StudioStoreContext).withTypes<typeof studioStore.dispatch>()

export const useStudio = <Selected>(selector: (state: StudioState) => Selected) =>
  useRootSelector((state) => selector(state.studio))
