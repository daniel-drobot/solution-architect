import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { borrowedLoan, RENEWED_DUE_DATE, type Loan } from '../mocks/loans'

const initialState: { loans: Loan[] } = { loans: [borrowedLoan] }

export const loansSlice = createSlice({
  name: 'loans',
  initialState,
  reducers: {
    renewalRequested(state, { payload }: PayloadAction<string>) {
      const loan = state.loans.find(({ id }) => id === payload)
      if (loan) loan.status = 'requested'
    },
    renewalApproved(state, { payload }: PayloadAction<string>) {
      const loan = state.loans.find(({ id }) => id === payload)
      if (!loan) return
      loan.status = 'renewed'
      loan.dueDate = RENEWED_DUE_DATE
    },
  },
})

export const { renewalRequested, renewalApproved } = loansSlice.actions
