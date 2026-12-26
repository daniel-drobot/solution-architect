import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { loansSlice } from './loansSlice'

export const createPrototypeStore = () => configureStore({ reducer: { loans: loansSlice.reducer } })

type PrototypeStore = ReturnType<typeof createPrototypeStore>

export const useAppDispatch = useDispatch.withTypes<PrototypeStore['dispatch']>()
export const useAppSelector = useSelector.withTypes<ReturnType<PrototypeStore['getState']>>()
