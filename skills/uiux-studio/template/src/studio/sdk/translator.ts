import { usePreview } from './preview'

type Params = Record<string, string | number>

const isolate = (value: string) => `\u2068${value}\u2069`

export function createTranslator<Key extends string>(
  messages: Record<string, Record<Key, string>>,
) {
  return function useTranslate() {
    const { locale } = usePreview()
    const dictionary = messages[locale.id]
    if (!dictionary) throw new Error(`No messages for locale "${locale.id}"`)
    return (key: Key, params: Params = {}) =>
      dictionary[key].replace(/\{(\w+)\}/g, (match, name: string) => {
        const value = params[name]
        if (value === undefined) return match
        return locale.dir === 'rtl' ? isolate(String(value)) : String(value)
      })
  }
}
