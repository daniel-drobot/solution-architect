import { useTranslate } from '../../../i18n/useTranslate'
import type { LoanStatus } from '../../../mocks/loans'

const tones: Record<LoanStatus, string> = {
  borrowed: 'border border-(--color-border) text-(--color-text-muted)',
  requested: 'bg-(--color-waiting-soft) text-(--color-on-waiting-soft)',
  renewed: 'bg-(--color-done-soft) text-(--color-on-done-soft)',
}

export function StatusBadge({ status }: { status: LoanStatus }) {
  const t = useTranslate()
  return (
    <span
      className={`w-fit rounded-sm px-(--space-2) py-(--space-1) [font:var(--type-label)] ${tones[status]}`}
    >
      {t(`status.${status}`)}
    </span>
  )
}
