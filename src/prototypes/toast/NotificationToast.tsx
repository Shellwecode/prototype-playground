import { motion, AnimatePresence } from 'motion/react'
import { CircleCheck, CircleAlert, CircleX, Info, X } from 'lucide-react'

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD
 *
 * Trigger: isVisible flips false → true.
 * The toast lives at the top of the preview area and slides in
 * from above with a spring whose bounce/duration the user tunes
 * live in the DialKit panel.
 *
 *    0ms   slides from y = -20 → topOffset, fades 0 → 1 (spring)
 *  exit    reverses (same spring) when isVisible flips off
 * ───────────────────────────────────────────────────────── */

type Variant = 'success' | 'info' | 'warning' | 'error'

const VARIANTS: Record<Variant, {
  icon: typeof CircleCheck
  iconClass: string
  bg: string
  ring: string
}> = {
  success: { icon: CircleCheck, iconClass: 'text-emerald-600', bg: 'bg-white', ring: 'ring-emerald-100' },
  info:    { icon: Info,        iconClass: 'text-sky-600',     bg: 'bg-white', ring: 'ring-sky-100' },
  warning: { icon: CircleAlert, iconClass: 'text-amber-600',   bg: 'bg-white', ring: 'ring-amber-100' },
  error:   { icon: CircleX,     iconClass: 'text-rose-600',    bg: 'bg-white', ring: 'ring-rose-100' },
}

export type NotificationToastProps = {
  isVisible: boolean
  title:      string
  body:       string
  variant:    Variant
  opacity:    number
  topOffset:  number  // px from top of preview area
  spring: { type: 'spring'; visualDuration?: number; bounce?: number }
  onDismiss: () => void
}

export function NotificationToast({
  isVisible, title, body, variant, opacity, topOffset, spring, onDismiss,
}: NotificationToastProps) {
  const v = VARIANTS[variant]
  const Icon = v.icon

  return (
    <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={`pointer-events-auto mt-0 ${v.bg} ${v.ring} ring-1 shadow-xl shadow-stone-900/10 border border-stone-200/80 rounded-xl px-4 py-3 flex items-start gap-3 min-w-[320px] max-w-[460px]`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity, y: topOffset }}
            exit={{    opacity: 0, y: -20 }}
            transition={spring}
          >
            <Icon size={20} className={`shrink-0 mt-0.5 ${v.iconClass}`} />
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold text-stone-900 truncate">
                {title}
              </div>
              {body && (
                <div className="text-[13px] text-stone-600 mt-0.5 leading-snug">
                  {body}
                </div>
              )}
            </div>
            <button
              onClick={onDismiss}
              className="shrink-0 -mr-1 -mt-1 p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
