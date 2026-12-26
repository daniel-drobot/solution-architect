import { CalendarPlus } from 'lucide-react'
import { useDate } from '../../../i18n/useDate'
import { useTranslate } from '../../../i18n/useTranslate'
import type { Loan } from '../../../mocks/loans'
import { Button } from '../../../ui-kit/shared/button/Button'
import { StatusBadge } from '../../../ui-kit/shared/status-badge/StatusBadge'

export interface LoanScreenProps {
  loan: Loan
  onRenew?: () => void
}

export function LoanScreen({ loan, onRenew }: LoanScreenProps) {
  const t = useTranslate()
  const date = useDate()
  return (
    <main className="grid h-(--preview-height) grid-rows-[1fr_auto] bg-(--color-background) pt-(--safe-top) pb-(--safe-bottom) text-(--color-text)">
      <div className="grid auto-rows-max content-start gap-(--space-6) overflow-y-auto p-(--space-4)">
        <h1 className="[font:var(--type-title)]">{t('loan.title')}</h1>
        <article className="grid gap-(--space-2) border-t border-(--color-border) pt-(--space-4)">
          <h2 className="[font:var(--type-heading)]">{loan.book}</h2>
          <p className="text-(--color-text-muted) [font:var(--type-body)]">{loan.author}</p>
          <p className="[font:var(--type-body)]">{t('loan.due', { date: date(loan.dueDate) })}</p>
          <StatusBadge status={loan.status} />
        </article>
        {loan.status === 'requested' && (
          <p className="[font:var(--type-body)]">{t('loan.requested')}</p>
        )}
        {loan.status === 'renewed' && (
          <p className="[font:var(--type-body)]">
            {t('loan.renewed', { date: date(loan.dueDate) })}
          </p>
        )}
      </div>
      {loan.status === 'borrowed' && (
        <div className="grid p-(--space-4)">
          <Button icon={CalendarPlus} onClick={onRenew}>
            {t('loan.renew')}
          </Button>
        </div>
      )}
    </main>
  )
}
