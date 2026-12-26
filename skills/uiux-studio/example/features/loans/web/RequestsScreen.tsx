import { useDate } from '../../../i18n/useDate'
import { useTranslate } from '../../../i18n/useTranslate'
import type { Loan } from '../../../mocks/loans'
import { Button } from '../../../ui-kit/shared/button/Button'

export interface RequestsScreenProps {
  requests: Loan[]
  onApprove?: (loanId: string) => void
}

export function RequestsScreen({ requests, onApprove }: RequestsScreenProps) {
  const t = useTranslate()
  const date = useDate()
  return (
    <main className="grid content-start gap-(--space-6) bg-(--color-background) p-(--space-4) text-(--color-text) @min-[720px]/preview:p-(--space-8)">
      <h1 className="[font:var(--type-title)]">{t('requests.title')}</h1>
      {requests.length === 0 && (
        <p className="text-(--color-text-muted) [font:var(--type-body)]">{t('requests.empty')}</p>
      )}
      <ul className="grid gap-(--space-2)">
        {requests.map((loan) => (
          <li
            key={loan.id}
            className="grid items-center gap-(--space-4) rounded-lg bg-(--color-surface) p-(--space-4) shadow-(--elevation-raised) @min-[720px]/preview:grid-cols-[1fr_auto]"
          >
            <div className="grid gap-(--space-1)">
              <h2 className="[font:var(--type-heading)]">{loan.book}</h2>
              <p className="text-(--color-text-muted) [font:var(--type-body)]">
                {t('requests.from', { member: loan.member, date: date(loan.dueDate) })}
              </p>
            </div>
            <Button onClick={() => onApprove?.(loan.id)}>{t('requests.approve')}</Button>
          </li>
        ))}
      </ul>
    </main>
  )
}
