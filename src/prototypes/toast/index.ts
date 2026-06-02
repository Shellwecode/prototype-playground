import { BellRing } from 'lucide-react'
import type { Prototype } from '../types'
import { ToastPlayground } from './ToastPlayground'

export const ToastPrototype: Prototype = {
  id: 'toast',
  title: 'Notification toast',
  description: 'Spring entrance, variants, dismiss',
  icon: BellRing,
  Playground: ToastPlayground,
}
