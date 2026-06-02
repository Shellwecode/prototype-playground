import { Inbox } from 'lucide-react'
import type { Prototype } from '../types'
import { EmptyStatePlayground } from './EmptyStatePlayground'

export const EmptyStatePrototype: Prototype = {
  id: 'empty-state',
  title: 'Empty state',
  description: 'Tone, illustration, copy',
  icon: Inbox,
  Playground: EmptyStatePlayground,
}
