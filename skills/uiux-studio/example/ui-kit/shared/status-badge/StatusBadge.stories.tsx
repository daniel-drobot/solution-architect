import { defineComponent } from '@studio/sdk'
import { StatusBadge } from './StatusBadge'

export default defineComponent({
  title: 'StatusBadge',
  width: 420,
  variants: {
    'On loan': () => <StatusBadge status="borrowed" />,
    Waiting: () => <StatusBadge status="requested" />,
    Renewed: () => <StatusBadge status="renewed" />,
  },
})
