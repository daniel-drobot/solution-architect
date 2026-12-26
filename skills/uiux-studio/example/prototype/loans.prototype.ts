import { definePrototype } from '@studio/sdk'
import { lazy } from 'react'
import { PrototypeProvider } from './PrototypeProvider'

const MemberApp = lazy(() => import('./MemberApp'))
const StaffApp = lazy(() => import('./StaffApp'))

export const renewal = definePrototype({
  id: 'renewal',
  group: 'User flows',
  title: 'Loan renewal',
  hint: 'Ask to renew on the phone, then approve it in the web app.',
  StateProvider: PrototypeProvider,
  devices: [
    { id: 'member', title: 'Member, mobile', platform: 'mobile', App: MemberApp },
    { id: 'staff', title: 'Staff, web', platform: 'web', App: StaffApp },
  ],
})
