import { useDialKit } from 'dialkit'
import { PrototypeButton } from './PrototypeButton'
import type { ButtonSize, ButtonVariant } from './PrototypeButton'

export function ButtonPlayground() {
  const params = useDialKit('Button Config', {
    label:    'Continue',
    variant: {
      type: 'select' as const,
      options: ['primary', 'secondary', 'ghost', 'destructive'],
      default: 'primary',
    },
    size: {
      type: 'select' as const,
      options: ['sm', 'md', 'lg'],
      default: 'md',
    },
    withIcon:  true,
    loading:   false,
    disabled:  false,
    fullWidth: false,
    Spring: {
      visualDuration: [0.25, 0.05, 1, 0.05],
      bounce:         [0.4, 0, 0.8, 0.05],
    },
  })

  const spring = {
    type: 'spring' as const,
    visualDuration: params.Spring.visualDuration,
    bounce:         params.Spring.bounce,
  }

  return (
    <PrototypeButton
      label={params.label}
      variant={params.variant as ButtonVariant}
      size={params.size as ButtonSize}
      withIcon={params.withIcon}
      loading={params.loading}
      disabled={params.disabled}
      fullWidth={params.fullWidth}
      spring={spring}
    />
  )
}
