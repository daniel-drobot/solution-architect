import { defineScreen } from '@studio/sdk'
import { borrowedLoan, renewedLoan, requestedLoan } from '../../../mocks/loans'
import { LoanScreen } from './LoanScreen'

export default defineScreen({
  title: 'Loan',
  states: {
    'on loan': () => <LoanScreen loan={borrowedLoan} />,
    waiting: () => <LoanScreen loan={requestedLoan} />,
    renewed: () => <LoanScreen loan={renewedLoan} />,
  },
})
