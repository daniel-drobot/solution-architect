import { AppWindow, Monitor, Smartphone } from 'lucide-react'
import type { Platform } from '../sdk'

const icons = { browser: Monitor, phone: Smartphone, window: AppWindow }

export const platformIcon = ({ chrome }: Platform) => icons[chrome]
