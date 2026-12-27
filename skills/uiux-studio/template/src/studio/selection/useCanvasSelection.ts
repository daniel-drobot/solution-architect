import { useMemo, useState } from 'react'
import { useStudio, useStudioDispatch } from '../store/store'
import { studioActions, type CanvasKind, type CanvasTool } from '../store/studioSlice'
import type { ComponentSelection, PickedComponent } from './ComponentSelection'

export function useCanvasSelection(kind: CanvasKind, switchable = true): ComponentSelection {
  const dispatch = useStudioDispatch()
  const preferred = useStudio((state) => state.tools[kind])
  const tool = switchable ? preferred : 'select'
  const [picked, pick] = useState<PickedComponent>()

  return useMemo(() => {
    const changeTool = (next: CanvasTool) => {
      pick(undefined)
      dispatch(studioActions.toolSelected({ kind, tool: next }))
    }
    return {
      selecting: tool === 'select',
      changeTool: switchable ? changeTool : undefined,
      picked,
      pick,
    }
  }, [dispatch, kind, tool, switchable, picked])
}
