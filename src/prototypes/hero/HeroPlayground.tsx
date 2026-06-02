import { useState } from 'react'
import { useDialKit } from 'dialkit'
import { HeroSection } from './HeroSection'

export function HeroPlayground() {
  const [replayKey, setReplayKey] = useState(0)

  const params = useDialKit('Hero Config', {
    showEyebrow: true,
    eyebrow:     'New · Spring 2026',
    headline:    'Ship beautiful interfaces, faster.',
    subhead:     'A toolkit for designers who code — animation, controls, and design critique in one tight loop.',
    ctaText:     'Get started',
    secondaryText: 'Read the docs',
    showSecondary: true,
    alignment: {
      type: 'select' as const,
      options: ['left', 'center'],
      default: 'center',
    },
    background: {
      type: 'select' as const,
      options: ['warm', 'cool', 'dark', 'minimal'],
      default: 'warm',
    },
    Spring: {
      visualDuration: [0.55, 0.1, 1.5, 0.05],
      bounce:         [0.2, 0, 0.8, 0.05],
    },
    replay: { type: 'action' as const, label: 'Replay entrance' },
  }, {
    onAction: (path) => {
      if (path === 'replay') setReplayKey(k => k + 1)
    },
  })

  const spring = {
    type: 'spring' as const,
    visualDuration: params.Spring.visualDuration,
    bounce:         params.Spring.bounce,
  }

  return (
    <HeroSection
      replayKey={replayKey}
      showEyebrow={params.showEyebrow}
      eyebrow={params.eyebrow}
      headline={params.headline}
      subhead={params.subhead}
      ctaText={params.ctaText}
      secondaryText={params.secondaryText}
      showSecondary={params.showSecondary}
      alignment={params.alignment as 'left' | 'center'}
      background={params.background as 'warm' | 'cool' | 'dark' | 'minimal'}
      spring={spring}
    />
  )
}
