import { Sparkles } from 'lucide-react'
import type { Prototype } from '../types'
import { HeroPlayground } from './HeroPlayground'

export const HeroPrototype: Prototype = {
  id: 'hero',
  title: 'Hero section',
  description: 'Marketing block, copy + variants',
  icon: Sparkles,
  Playground: HeroPlayground,
}
