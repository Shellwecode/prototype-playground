import type { Prototype } from '../prototypes/types'

export function PrototypeSidebar({
  items,
  currentId,
}: {
  items: Prototype[]
  currentId: string
}) {
  return (
    <aside className="w-[240px] shrink-0 h-full bg-white border-r border-stone-200 flex flex-col">
      <div className="px-4 pt-5 pb-3 flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
          Prototypes
        </div>
        <span className="text-[11px] text-stone-400 font-medium tabular-nums">
          {items.length}
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {items.map(p => {
          const active = p.id === currentId
          const Icon = p.icon
          return (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={[
                'relative flex items-start gap-2.5 px-2.5 py-2 rounded-md mb-0.5',
                'text-[13px] transition-colors',
                active
                  ? 'bg-stone-100 text-stone-900'
                  : 'text-stone-700 hover:bg-stone-50',
              ].join(' ')}
            >
              {active && (
                <span className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-blue-600" />
              )}
              <Icon
                size={15}
                className={`shrink-0 mt-0.5 ${active ? 'text-blue-600' : 'text-stone-500'}`}
              />
              <div className="min-w-0">
                <div className="font-medium truncate">{p.title}</div>
                <div className="text-[11.5px] text-stone-500 truncate leading-tight">
                  {p.description}
                </div>
              </div>
            </a>
          )
        })}
      </nav>

      <div className="px-4 py-3 border-t border-stone-200 text-[11px] text-stone-400">
        playground.local
      </div>
    </aside>
  )
}
