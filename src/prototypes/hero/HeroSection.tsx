import { motion } from 'motion/react'
import { ArrowRight, Sparkles } from 'lucide-react'

/* ─────────────────────────────────────────────────────────
 * HeroSection — marketing block with tunable copy, alignment,
 * background, and entrance spring.
 *
 *    0ms   eyebrow chip rises + fades
 *  120ms   headline rises + fades
 *  240ms   subhead rises + fades
 *  360ms   CTAs rise + fade
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  eyebrowIn:  0,
  headlineIn: 0.12,
  subheadIn:  0.24,
  ctaIn:      0.36,
}

export type HeroAlignment   = 'left' | 'center'
export type HeroBackground  = 'warm' | 'cool' | 'dark' | 'minimal'

export type HeroSectionProps = {
  replayKey:     number
  showEyebrow:   boolean
  eyebrow:       string
  headline:      string
  subhead:       string
  ctaText:       string
  secondaryText: string
  showSecondary: boolean
  alignment:     HeroAlignment
  background:    HeroBackground
  spring: { type: 'spring'; visualDuration?: number; bounce?: number }
}

const BG: Record<HeroBackground, { surface: string; text: string; mute: string; accent: string }> = {
  warm:    { surface: 'bg-gradient-to-br from-rose-50 via-amber-50 to-orange-100',  text: 'text-stone-900', mute: 'text-stone-600', accent: 'bg-stone-900 text-white hover:bg-stone-800' },
  cool:    { surface: 'bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-100',  text: 'text-stone-900', mute: 'text-stone-600', accent: 'bg-indigo-600 text-white hover:bg-indigo-700' },
  dark:    { surface: 'bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900', text: 'text-white',    mute: 'text-stone-300', accent: 'bg-white text-stone-900 hover:bg-stone-100' },
  minimal: { surface: 'bg-white',                                                    text: 'text-stone-900', mute: 'text-stone-500', accent: 'bg-blue-600 text-white hover:bg-blue-700' },
}

export function HeroSection({
  replayKey, showEyebrow, eyebrow, headline, subhead, ctaText, secondaryText,
  showSecondary, alignment, background, spring,
}: HeroSectionProps) {
  const palette = BG[background]
  const isCenter = alignment === 'center'

  return (
    <div className={`absolute inset-0 ${palette.surface} flex items-center px-12 py-16`} key={replayKey}>
      <div className={`w-full max-w-3xl mx-auto ${isCenter ? 'text-center' : 'text-left'}`}>
        {showEyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: TIMING.eyebrowIn }}
            className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full mb-5 ${
              background === 'dark'
                ? 'bg-white/10 text-white border border-white/15'
                : 'bg-white/70 text-stone-700 border border-stone-200/80 backdrop-blur'
            }`}
          >
            <Sparkles size={12} />
            {eyebrow}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: TIMING.headlineIn }}
          className={`${palette.text} text-[44px] leading-[1.05] font-semibold tracking-tight`}
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: TIMING.subheadIn }}
          className={`mt-5 text-[16px] leading-relaxed ${palette.mute} ${isCenter ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
        >
          {subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: TIMING.ctaIn }}
          className={`mt-7 flex items-center gap-4 ${isCenter ? 'justify-center' : ''}`}
        >
          <button className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-md text-[14px] font-medium transition-colors ${palette.accent}`}>
            {ctaText}
            <ArrowRight size={15} />
          </button>
          {showSecondary && (
            <a href="#" className={`text-[14px] font-medium ${palette.mute} hover:underline`}>
              {secondaryText} →
            </a>
          )}
        </motion.div>
      </div>
    </div>
  )
}
