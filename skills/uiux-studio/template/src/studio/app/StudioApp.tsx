import '@fontsource-variable/mona-sans/wdth.css'
import { MotionConfig } from 'motion/react'
import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { snappy } from '../motion/transitions'
import { landingSection } from '../registry/entries'
import { studioStore } from '../store/store'
import { StudioStoreContext } from '../store/storeContext'
import { StudioPage } from './StudioPage'
import './studio.css'

export function StudioApp() {
  return (
    <Provider store={studioStore} context={StudioStoreContext}>
      <MotionConfig reducedMotion="user" transition={snappy}>
        <BrowserRouter>
          <Routes>
            <Route path="/:section/:entryId?" element={<StudioPage />} />
            <Route path="*" element={<Navigate to={`/${landingSection}`} replace />} />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </Provider>
  )
}
