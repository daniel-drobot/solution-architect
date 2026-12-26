import { usePreview } from '@studio/sdk'

export function useDate() {
  const { locale } = usePreview()
  const format = new Intl.DateTimeFormat(locale.id, { day: 'numeric', month: 'long' })
  return (isoDate: string) => format.format(new Date(`${isoDate}T12:00:00`))
}
