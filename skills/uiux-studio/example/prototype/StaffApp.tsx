import { createSelector } from '@reduxjs/toolkit'
import { RequestsScreen } from '../features/loans/web/RequestsScreen'
import type { Loan } from '../mocks/loans'
import { renewalApproved } from './loansSlice'
import { useAppDispatch, useAppSelector } from './store'

const selectRequests = createSelector(
  (state: { loans: { loans: Loan[] } }) => state.loans.loans,
  (loans) => loans.filter(({ status }) => status === 'requested'),
)

export default function StaffApp() {
  const dispatch = useAppDispatch()
  const requests = useAppSelector(selectRequests)
  return (
    <RequestsScreen requests={requests} onApprove={(loanId) => dispatch(renewalApproved(loanId))} />
  )
}
