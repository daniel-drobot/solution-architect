import { defineScreen } from '@studio/sdk'
import { requestedLoan } from '../../../mocks/loans'
import { RequestsScreen } from './RequestsScreen'

export default defineScreen({
  title: 'Renewal requests',
  states: {
    'one waiting': () => <RequestsScreen requests={[requestedLoan]} />,
    empty: () => <RequestsScreen requests={[]} />,
  },
})
