import { defineCanvas } from '@studio/sdk'

export const memberRenewal = defineCanvas({
  id: 'mobile-renewal',
  section: 'design',
  platform: 'mobile',
  group: 'User flows',
  title: 'Loan renewal',
  rows: [
    {
      title: 'Member asks to renew',
      note: 'Continues in the web app, where staff approve the request.',
      items: [
        { id: 'borrowed', ref: 'features/loans/mobile/LoanScreen', state: 'on loan' },
        { id: 'waiting', ref: 'features/loans/mobile/LoanScreen', state: 'waiting' },
        { id: 'renewed', ref: 'features/loans/mobile/LoanScreen', state: 'renewed' },
      ],
    },
  ],
  links: [
    { from: 'borrowed', to: 'waiting', label: 'Asks to renew' },
    { from: 'waiting', to: 'renewed', label: 'Staff approve' },
  ],
})

export const staffRenewal = defineCanvas({
  id: 'web-renewal',
  section: 'design',
  platform: 'web',
  group: 'User flows',
  title: 'Loan renewal',
  rows: [
    {
      title: 'Staff approve the request',
      items: [
        { id: 'waiting', ref: 'features/loans/web/RequestsScreen', state: 'one waiting' },
        { id: 'empty', ref: 'features/loans/web/RequestsScreen', state: 'empty' },
      ],
    },
  ],
  links: [{ from: 'waiting', to: 'empty', label: 'Approves' }],
})
