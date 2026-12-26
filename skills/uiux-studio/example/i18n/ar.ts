import type { MessageKey } from './en'

export const ar: Record<MessageKey, string> = {
  'loan.title': 'إعارتك',
  'loan.due': 'موعد الإرجاع {date}',
  'loan.renew': 'طلب التجديد',
  'loan.requested': 'سيظهر رد المكتبة على طلبك هنا.',
  'loan.renewed': 'يمكنك الاحتفاظ به حتى {date}.',
  'requests.title': 'طلبات التجديد',
  'requests.from': '{member}، موعد الإرجاع {date}',
  'requests.approve': 'الموافقة على التجديد',
  'requests.empty': 'لا توجد طلبات في الانتظار.',
  'status.borrowed': 'معار',
  'status.requested': 'قيد الانتظار',
  'status.renewed': 'تم التجديد',
}
