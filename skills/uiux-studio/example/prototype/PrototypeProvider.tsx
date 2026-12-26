import { useState, type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { createPrototypeStore } from './store'

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createPrototypeStore)
  return <Provider store={store}>{children}</Provider>
}
