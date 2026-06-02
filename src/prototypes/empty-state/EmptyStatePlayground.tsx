import { useDialKit } from 'dialkit'
import { EmptyStateBlock } from './EmptyStateBlock'
import type { EmptyIconName, EmptyMode, EmptyTone } from './EmptyStateBlock'

export function EmptyStatePlayground() {
  const params = useDialKit('Empty State Config', {
    mode: {
      type: 'select' as const,
      options: ['icon', 'illustration', 'none'],
      default: 'icon',
    },
    iconName: {
      type: 'select' as const,
      options: ['FolderOpen', 'Inbox', 'Search', 'Sparkles', 'FileText'],
      default: 'Inbox',
    },
    headline:     'Your inbox is empty',
    body:         "When teammates send you messages, they'll show up here.",
    primaryCta:   'Start a thread',
    secondaryCta: 'Learn more',
    showSecondary: true,
    tone: {
      type: 'select' as const,
      options: ['friendly', 'serious'],
      default: 'friendly',
    },
  })

  return (
    <EmptyStateBlock
      mode={params.mode as EmptyMode}
      iconName={params.iconName as EmptyIconName}
      headline={params.headline}
      body={params.body}
      primaryCta={params.primaryCta}
      secondaryCta={params.secondaryCta}
      showSecondary={params.showSecondary}
      tone={params.tone as EmptyTone}
    />
  )
}
