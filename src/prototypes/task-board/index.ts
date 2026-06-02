import { Kanban } from 'lucide-react'
import type { Prototype } from '../types'
import { TaskBoardPlayground } from './TaskBoardPlayground'

export const TaskBoardPrototype: Prototype = {
  id: 'task-board',
  title: 'Task board',
  description: 'Cards × columns, layout knobs',
  icon: Kanban,
  Playground: TaskBoardPlayground,
}
