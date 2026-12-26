import { createTranslator } from '@studio/sdk'
import { ar } from './ar'
import { en, type MessageKey } from './en'

export const useTranslate = createTranslator<MessageKey>({ en, ar })
