import { defineCanvas, type CanvasDefinition } from '@studio/sdk'

const rows: CanvasDefinition['rows'] = [
  {
    title: 'Controls',
    items: [
      { id: 'button', ref: 'ui-kit/shared/button/Button' },
      { id: 'status', ref: 'ui-kit/shared/status-badge/StatusBadge' },
    ],
  },
]

const kit = { section: 'ui-kit', group: 'Components', title: 'Controls', rows } as const

export const webKit = defineCanvas({ ...kit, id: 'web-kit', platform: 'web' })
export const mobileKit = defineCanvas({ ...kit, id: 'mobile-kit', platform: 'mobile' })
