import { Calendar, Tag } from 'lucide-react'

export type TaskCard = {
  id:     string
  title:  string
  label?: { text: string; color: 'rose' | 'amber' | 'blue' | 'emerald' | 'violet' }
  due?:   string
  avatar?: { initials: string; color: string }
}

export type Column = {
  id:    string
  title: string
  cards: TaskCard[]
}

const LABEL_COLORS: Record<NonNullable<TaskCard['label']>['color'], string> = {
  rose:    'bg-rose-100 text-rose-700',
  amber:   'bg-amber-100 text-amber-800',
  blue:    'bg-blue-100 text-blue-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  violet:  'bg-violet-100 text-violet-700',
}

export type TaskBoardProps = {
  columns:       Column[]
  compactCards:  boolean
  showAvatars:   boolean
  showLabels:    boolean
  showDueDates:  boolean
  columnGap:     number
  cardRadius:    number
}

export function TaskBoard({
  columns, compactCards, showAvatars, showLabels, showDueDates, columnGap, cardRadius,
}: TaskBoardProps) {
  return (
    <div className="absolute inset-0 overflow-auto p-6">
      <div
        className="flex h-full min-h-[420px]"
        style={{ gap: columnGap }}
      >
        {columns.map(col => (
          <div key={col.id} className="flex-1 min-w-[220px] flex flex-col">
            <div className="flex items-center justify-between px-1 mb-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-stone-600">
                {col.title}
              </div>
              <span className="text-[11px] font-medium text-stone-400 tabular-nums bg-stone-100 rounded-full px-2 py-0.5">
                {col.cards.length}
              </span>
            </div>

            <div className="flex flex-col gap-2 flex-1">
              {col.cards.map(card => (
                <div
                  key={card.id}
                  className="bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow p-3 cursor-grab"
                  style={{ borderRadius: cardRadius }}
                >
                  <div className="text-[13.5px] font-medium text-stone-900 leading-snug">
                    {card.title}
                  </div>

                  {!compactCards && (
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      {showLabels && card.label && (
                        <span className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-1.5 py-0.5 rounded ${LABEL_COLORS[card.label.color]}`}>
                          <Tag size={10} />
                          {card.label.text}
                        </span>
                      )}
                      {showDueDates && card.due && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
                          <Calendar size={11} />
                          {card.due}
                        </span>
                      )}
                      {showAvatars && card.avatar && (
                        <div
                          className={`ml-auto w-5 h-5 rounded-full ${card.avatar.color} text-white text-[9.5px] font-semibold flex items-center justify-center`}
                        >
                          {card.avatar.initials}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
