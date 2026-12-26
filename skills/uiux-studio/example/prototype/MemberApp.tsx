import { LoanScreen } from '../features/loans/mobile/LoanScreen'
import { renewalRequested } from './loansSlice'
import { useAppDispatch, useAppSelector } from './store'

export default function MemberApp() {
  const dispatch = useAppDispatch()
  const loan = useAppSelector((state) => state.loans.loans[0])
  if (!loan) return null
  return <LoanScreen loan={loan} onRenew={() => dispatch(renewalRequested(loan.id))} />
}
