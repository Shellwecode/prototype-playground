import { motion } from 'motion/react'
import { ArrowRight, Loader2 } from 'lucide-react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive'
export type ButtonSize    = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:     'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
  secondary:   'bg-stone-100 text-stone-900 hover:bg-stone-200 active:bg-stone-300 border border-stone-200',
  ghost:       'bg-transparent text-stone-700 hover:bg-stone-100 active:bg-stone-200',
  destructive: 'bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8  px-3   text-[12px] gap-1.5',
  md: 'h-10 px-4   text-[14px] gap-2',
  lg: 'h-12 px-5   text-[16px] gap-2.5',
}

const ICON_SIZE: Record<ButtonSize, number> = { sm: 13, md: 15, lg: 18 }

export type PrototypeButtonProps = {
  label:     string
  variant:   ButtonVariant
  size:      ButtonSize
  withIcon:  boolean
  loading:   boolean
  disabled:  boolean
  fullWidth: boolean
  spring: { type: 'spring'; visualDuration?: number; bounce?: number }
}

export function PrototypeButton({
  label, variant, size, withIcon, loading, disabled, fullWidth, spring,
}: PrototypeButtonProps) {
  const isInteractive = !loading && !disabled
  const iconSize = ICON_SIZE[size]

  return (
    <div className="absolute inset-0 flex items-center justify-center p-12">
      <div className={fullWidth ? 'w-full max-w-md' : ''}>
        <motion.button
          disabled={!isInteractive}
          whileHover={isInteractive ? { scale: 1.03 } : undefined}
          whileTap={isInteractive ? { scale: 0.97 } : undefined}
          transition={spring}
          className={[
            'inline-flex items-center justify-center rounded-md font-medium select-none transition-colors',
            VARIANTS[variant],
            SIZES[size],
            fullWidth ? 'w-full' : '',
            !isInteractive ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
          ].join(' ')}
        >
          {loading
            ? <Loader2 size={iconSize} className="animate-spin" />
            : withIcon && <ArrowRight size={iconSize} />}
          <span>{label}</span>
        </motion.button>
      </div>
    </div>
  )
}
