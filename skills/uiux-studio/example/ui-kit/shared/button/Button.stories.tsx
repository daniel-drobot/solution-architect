import { defineComponent } from '@studio/sdk'
import { CalendarPlus } from 'lucide-react'
import { useTranslate } from '../../../i18n/useTranslate'
import { Button } from './Button'

function Renew({ withIcon = false }: { withIcon?: boolean }) {
  const t = useTranslate()
  return <Button icon={withIcon ? CalendarPlus : undefined}>{t('loan.renew')}</Button>
}

export default defineComponent({
  title: 'Button',
  description: 'One per screen. The label says what happens.',
  width: 420,
  variants: {
    Text: () => <Renew />,
    'With icon': () => <Renew withIcon />,
  },
})
