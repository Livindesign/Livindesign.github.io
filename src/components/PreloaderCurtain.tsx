import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

interface PreloaderCurtainProps {
  onDone: () => void
}

/**
 * 极速建筑幕布开场（约 0.85s）：纯白画廊精密计数 00 -> 100 后顺滑向上揭幕。
 */
export function PreloaderCurtain({ onDone }: PreloaderCurtainProps) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(!reduceMotion)

  useEffect(() => {
    if (reduceMotion) {
      onDone()
      return
    }

    let rafId = 0
    const start = performance.now()
    const duration = 720

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setTimeout(() => {
          setVisible(false)
          onDone()
        }, 120)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [onDone, reduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#FFFFFF] px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[#5A606E]">
            <span>YANG LI — ARCHIVE</span>
            <span>HANGZHOU / UTC+8</span>
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-[0.22em] text-[#5A606E] uppercase">
                Initializing Spatial Stage
              </span>
              <span className="font-display text-6xl font-semibold tracking-tight text-[#0A0C10] tabular-nums sm:text-8xl">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
            <div className="mt-5 h-[1.5px] w-full overflow-hidden bg-[#0A0C10]/10">
              <div
                className="h-full bg-[#0047FF] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#5A606E]">
            <span>AI PRODUCT &amp; EXPERIENCE LEAD</span>
            <span>2011 — {new Date().getFullYear()}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
