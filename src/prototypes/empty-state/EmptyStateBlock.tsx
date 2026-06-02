import { FolderOpen, Inbox, Search, Sparkles, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type EmptyMode = 'icon' | 'illustration' | 'none'
export type EmptyTone = 'friendly' | 'serious'
export type EmptyIconName = 'FolderOpen' | 'Inbox' | 'Search' | 'Sparkles' | 'FileText'

const ICONS: Record<EmptyIconName, LucideIcon> = {
  FolderOpen, Inbox, Search, Sparkles, FileText,
}

const TONES: Record<EmptyTone, { ring: string; iconBg: string; iconFg: string; primary: string }> = {
  friendly: {
    ring:    'ring-rose-100',
    iconBg:  'bg-rose-100',
    iconFg:  'text-rose-600',
    primary: 'bg-rose-600 text-white hover:bg-rose-700',
  },
  serious: {
    ring:    'ring-stone-100',
    iconBg:  'bg-stone-100',
    iconFg:  'text-stone-700',
    primary: 'bg-stone-900 text-white hover:bg-stone-800',
  },
}

export type EmptyStateProps = {
  mode:          EmptyMode
  iconName:      EmptyIconName
  headline:      string
  body:          string
  primaryCta:    string
  secondaryCta:  string
  showSecondary: boolean
  tone:          EmptyTone
}

export function EmptyStateBlock({
  mode, iconName, headline, body, primaryCta, secondaryCta, showSecondary, tone,
}: EmptyStateProps) {
  const palette = TONES[tone]
  const Icon = ICONS[iconName]

  return (
    <div className="absolute inset-0 flex items-center justify-center p-12">
      <div className="text-center max-w-md">
        {mode === 'icon' && (
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-5 ${palette.iconBg} ${palette.iconFg} ring-8 ${palette.ring}`}>
            <Icon size={28} />
          </div>
        )}

        {mode === 'illustration' && (
          <div className="mx-auto mb-6 w-32 h-24 relative">
            <svg viewBox="0 0 160 120" className="w-full h-full">
              <rect x="20" y="30" width="120" height="80" rx="8" className={tone === 'friendly' ? 'fill-rose-100' : 'fill-stone-100'} />
              <rect x="20" y="30" width="120" height="18" rx="8" className={tone === 'friendly' ? 'fill-rose-200' : 'fill-stone-200'} />
              <circle cx="30" cy="39" r="3" className={tone === 'friendly' ? 'fill-rose-400' : 'fill-stone-400'} />
              <circle cx="42" cy="39" r="3" className={tone === 'friendly' ? 'fill-rose-400' : 'fill-stone-400'} />
              <rect x="32" y="60" width="60" height="6" rx="3" className={tone === 'friendly' ? 'fill-rose-200' : 'fill-stone-200'} />
              <rect x="32" y="74" width="80" height="6" rx="3" className={tone === 'friendly' ? 'fill-rose-200' : 'fill-stone-200'} />
              <rect x="32" y="88" width="40" height="6" rx="3" className={tone === 'friendly' ? 'fill-rose-200' : 'fill-stone-200'} />
            </svg>
          </div>
        )}

        <h2 className="text-[20px] font-semibold text-stone-900 tracking-tight">
          {headline}
        </h2>
        <p className="mt-2 text-[14px] text-stone-600 leading-relaxed">
          {body}
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button className={`h-9 px-4 rounded-md text-[13px] font-medium transition-colors ${palette.primary}`}>
            {primaryCta}
          </button>
          {showSecondary && (
            <button className="h-9 px-4 rounded-md text-[13px] font-medium text-stone-700 hover:bg-stone-100 transition-colors">
              {secondaryCta}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
