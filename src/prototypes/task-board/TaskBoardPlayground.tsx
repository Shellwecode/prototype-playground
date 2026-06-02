import { useMemo, useState } from 'react'
import { useDialKit } from 'dialkit'
import { TaskBoard, type Column, type TaskCard } from './TaskBoard'

const COLUMN_TITLES = ['To do', 'In progress', 'Review', 'Done']

const TITLES = [
  'Draft the launch announcement',
  'Migrate auth to new provider',
  'Polish onboarding empty states',
  'Investigate flaky CI run',
  'Wire up Stripe webhook retries',
  'Refactor the dashboard query',
  'Q3 OKR check-in doc',
  'Review the new pricing copy',
  'Spike: edge runtime feasibility',
  'Triage incoming bug reports',
  'Tighten the design tokens',
  'Add audit log for deletions',
  'Update brand color palette',
  'Cut the v2.4 release',
  'Sync with marketing on hero',
  'Fix dark-mode contrast on settings',
  'Land the new search index',
  'Prototype team-billing flow',
]

const LABELS: NonNullable<TaskCard['label']>[] = [
  { text: 'design',  color: 'rose'    },
  { text: 'infra',   color: 'blue'    },
  { text: 'bug',     color: 'amber'   },
  { text: 'feature', color: 'emerald' },
  { text: 'spike',   color: 'violet'  },
]

const AVATARS = [
  { initials: 'AM', color: 'bg-rose-500'    },
  { initials: 'JS', color: 'bg-blue-500'    },
  { initials: 'KL', color: 'bg-emerald-500' },
  { initials: 'TP', color: 'bg-amber-500'   },
  { initials: 'NR', color: 'bg-violet-500'  },
]

const DUE_DATES = ['Today', 'Tomorrow', 'Fri', 'Mon', 'Jun 12', 'Jul 3']

function pseudoRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function buildColumns(columnCount: number, cardsPerColumn: number, seed: number): Column[] {
  const rand = pseudoRandom(seed)
  let idx = 0
  return COLUMN_TITLES.slice(0, columnCount).map((title, ci) => ({
    id: `col-${ci}`,
    title,
    cards: Array.from({ length: cardsPerColumn }).map((_, i) => {
      const t = TITLES[(idx++ + Math.floor(rand() * TITLES.length)) % TITLES.length]
      return {
        id: `${ci}-${i}-${seed}`,
        title: t,
        label:  LABELS[Math.floor(rand() * LABELS.length)],
        due:    DUE_DATES[Math.floor(rand() * DUE_DATES.length)],
        avatar: AVATARS[Math.floor(rand() * AVATARS.length)],
      }
    }),
  }))
}

export function TaskBoardPlayground() {
  const [seed, setSeed] = useState(42)

  const params = useDialKit('Task Board Config', {
    columnCount:    [3, 2, 4, 1],
    cardsPerColumn: [3, 1, 6, 1],
    compactCards:   false,
    showAvatars:    true,
    showLabels:     true,
    showDueDates:   true,
    columnGap:      [16, 4, 48, 1],
    cardRadius:     [10, 0, 24, 1],
    regenerate: { type: 'action' as const, label: 'Regenerate content' },
  }, {
    onAction: (path) => {
      if (path === 'regenerate') setSeed(s => s + 1)
    },
  })

  const columns = useMemo(
    () => buildColumns(params.columnCount, params.cardsPerColumn, seed),
    [params.columnCount, params.cardsPerColumn, seed],
  )

  return (
    <TaskBoard
      columns={columns}
      compactCards={params.compactCards}
      showAvatars={params.showAvatars}
      showLabels={params.showLabels}
      showDueDates={params.showDueDates}
      columnGap={params.columnGap}
      cardRadius={params.cardRadius}
    />
  )
}
