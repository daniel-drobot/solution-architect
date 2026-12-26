export type LoanStatus = 'borrowed' | 'requested' | 'renewed'

export interface Loan {
  id: string
  book: string
  author: string
  member: string
  dueDate: string
  status: LoanStatus
}

export const RENEWED_DUE_DATE = '2026-04-02'

export const borrowedLoan: Loan = {
  id: 'loan-1',
  book: 'The Left Hand of Darkness',
  author: 'Ursula K. Le Guin',
  member: 'Nadia Haddad',
  dueDate: '2026-03-12',
  status: 'borrowed',
}

export const requestedLoan: Loan = { ...borrowedLoan, status: 'requested' }

export const renewedLoan: Loan = {
  ...borrowedLoan,
  dueDate: RENEWED_DUE_DATE,
  status: 'renewed',
}
