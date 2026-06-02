import { MousePointerClick } from 'lucide-react'
import type { Prototype } from '../types'
import { ButtonPlayground } from './ButtonPlayground'

export const ButtonPrototype: Prototype = {
  id: 'button',
  title: 'Button',
  description: 'Variants, sizes, states, spring',
  icon: MousePointerClick,
  Playground: ButtonPlayground,
}
