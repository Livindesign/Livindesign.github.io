import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import type { Lang, MetricItem, ProfileData } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface CinemaManifestoProps {
  profile: ProfileData
  metrics: MetricItem[]
  lang: Lang
}

/**
 * 宽银幕展开宣言 + 速度感应巨幅轮廓字带：
 * 滚动时画框从 scale(0.9) 平滑张开，文字逐群组刷亮，底部轮廓字带随滚动双向滑行。
 */
export function CinemaManifesto({ profile, metrics, lang }: CinemaManifestoProps) {
  const wrapRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const text = lang === 'zh' ? profile.manifesto.zh : profile.manifesto.en

  const tokens = useMemo(() => {
    if (lang === 'en') {
      return text.split(' ').map((w, i, arr) => (i < arr.length - 1 ? `${w} ` : w))
    }
    const out: string[] = []
    let buf = ''
    for (const ch of text) {
      buf += ch
      if (buf.length >= 2 || /[，。、：；！？\s]/.test(ch)) {
        out.push(buf)
        buf = ''
      }
    }
    if (buf) out.push(buf)
    return out
  }, [text, lang])

  useEffect(() => {
    if (reduceMotion || !wrapRef.current) return

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.92, borderRadius: '36px' },
          {
            scale: 1,
            borderRadius: '20px',
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 88%',
              end: 'top 25%',
              scrub: true,
            },
          }
        )
      }

      const spans = gsap.utils.toArray<HTMLElement>('.cinema-token')
      gsap.fromTo(
        spans,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 72%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        }
      )

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }
    }, wrapRef)

    return () => ctx.revert()
  }, [reduceMotion, tokens])

  return (
    <section ref={wrapRef} className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div
          ref={frameRef}
          className="gallery-shadow overflow-hidden border border-[#0A0C10]/8 bg-white p-7 sm:p-12 lg:p-16 will-change-transform"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#5A606E]">
                <span className="h-px w-6 bg-[#0047FF]" />
                <span>{lang === 'zh' ? '架构与设计哲学' : 'Philosophy'}</span>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#5A606E]">
                {lang === 'zh' ? profile.bio.zh : profile.bio.en}
              </p>
            </div>

            <div className="lg:col-span-9">
              <p
                className="font-display font-medium tracking-[-0.028em] text-[#0A0C10]"
                style={{
                  fontSize: 'clamp(1.6rem, 3.1vw, 2.85rem)',
                  lineHeight: 1.36,
                }}
              >
                {tokens.map((t, i) => (
                  <span key={`${lang}-${i}`} className="cinema-token inline">
                    {t}
                  </span>
                ))}
              </p>

              {/* 4 项发丝线高对比战绩带 */}
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#0A0C10]/10 pt-8 lg:grid-cols-4">
                {metrics.map((m) => (
                  <div key={m.id}>
                    <div
                      className={`font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                        m.accent ? 'text-[#0047FF]' : 'text-[#0A0C10]'
                      }`}
                    >
                      {m.value}
                    </div>
                    <div className="mt-1.5 text-xs leading-relaxed text-[#5A606E]">
                      {lang === 'zh' ? m.label.zh : m.label.en}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 全站唯一的巨幅滚动联动轮廓字带 */}
      <div className="mt-20 overflow-hidden border-y border-[#0A0C10]/8 bg-[#F8F9FB] py-6 select-none sm:mt-28">
        <div
          ref={marqueeRef}
          className="flex w-max items-center gap-12 whitespace-nowrap font-display text-5xl font-semibold tracking-[-0.04em] will-change-transform sm:text-7xl"
        >
          {[
            'AI CREATIVE WORKBENCH',
            'INFINITE CANVAS',
            'DESIGN ENGINEERING',
            '12,786 ACTIVE USERS',
            '15-PERSON TEAM LEAD',
            'SYSTEMS ARCHITECTURE',
          ].map((word, idx) => (
            <span key={idx} className="flex items-center gap-12">
              <span className={idx % 2 === 0 ? 'stroke-display-strong' : 'text-[#0A0C10]/85'}>
                {word}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#0047FF]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
