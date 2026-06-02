import { useState } from 'react'
import { useDialKit } from 'dialkit'
import { NotificationToast } from './NotificationToast'

export function ToastPlayground() {
  const [isVisible, setIsVisible] = useState(true)

  const params = useDialKit('Toast Config', {
    title:   'Settings saved',
    body:    'Your preferences will sync to the cloud shortly.',
    variant: {
      type: 'select' as const,
      options: ['success', 'info', 'warning', 'error'],
      default: 'success',
    },
    opacity:   [1, 0, 1],
    topOffset: [32, 0, 200, 1],
    Spring: {
      visualDuration: [0.45, 0.1, 1.5, 0.05],
      bounce:         [0.35, 0, 0.8, 0.05],
    },
    show:  { type: 'action' as const, label: 'Show Toast' },
    hide:  { type: 'action' as const, label: 'Hide' },
    reset: { type: 'action' as const, label: 'Reset' },
  }, {
    onAction: (path) => {
      if (path === 'show') {
        setIsVisible(false)
        setTimeout(() => setIsVisible(true), 60)
      }
      if (path === 'hide')  setIsVisible(false)
      if (path === 'reset') setIsVisible(false)
    },
  })

  const spring = {
    type: 'spring' as const,
    visualDuration: params.Spring.visualDuration,
    bounce:         params.Spring.bounce,
  }

  return (
    <NotificationToast
      isVisible={isVisible}
      title={params.title}
      body={params.body}
      variant={params.variant as 'success' | 'info' | 'warning' | 'error'}
      opacity={params.opacity}
      topOffset={params.topOffset}
      spring={spring}
      onDismiss={() => setIsVisible(false)}
    />
  )
}
