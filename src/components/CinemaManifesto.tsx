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
 * 宽银幕展开宣言 + 滚动联动轮廓字带（纯 GPU transform / opacity，零重绘）：
 * 去除 borderRadius 逐帧重绘，将短语合并为精简分块刷亮，保持 120fps 丝滑。
 */
export function CinemaManifesto({ profile, metrics, lang }: CinemaManifestoProps) {
  const wrapRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const text = lang === 'zh' ? profile.manifesto.zh : profile.manifesto.en

  // 按标点或 5~6 字短语切分，保持刷亮层次同时大幅减少动画节点数
  const tokens = useMemo(() => {
    if (lang === 'en') {
      const words = text.split(' ')
      const chunks: string[] = []
      for (let i = 0; i < words.length; i += 2) {
        chunks.push(words.slice(i, i + 2).join(' ') + (i + 2 < words.length ? ' ' : ''))
      }
      return chunks
    }
    const out: string[] = []
    let buf = ''
    for (const ch of text) {
      buf += ch
      if (buf.length >= 5 || /[，。、：；！？]/.test(ch)) {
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
          { scale: 0.94, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 90%',
              end: 'top 30%',
              scrub: true,
            },
          }
        )
      }

      const spans = gsap.utils.toArray<HTMLElement>('.cinema-token')
      gsap.fromTo(
        spans,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 74%',
            end: 'bottom 58%',
            scrub: true,
          },
        }
      )

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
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
          className="gallery-shadow overflow-hidden rounded-[24px] border border-[#0A0C10]/8 bg-white p-7 sm:p-12 lg:p-16 will-change-transform"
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

              {/* 稀缺复合履历背书坐标条 */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#0A0C10]/8 pt-6 lg:grid-cols-4">
                {[
                  {
                    k: lang === 'zh' ? '组织执行底色' : 'Execution Rigor',
                    v: lang === 'zh' ? '军校指挥本科' : 'Military Command B.Eng',
                  },
                  {
                    k: lang === 'zh' ? '大厂深度沉淀' : 'Enterprise Scale',
                    v: lang === 'zh' ? '58 集团 9 年 · 突破奖' : '58 Group 9Y · Award',
                  },
                  {
                    k: lang === 'zh' ? '信息管理视野' : 'Academic Anchor',
                    v: lang === 'zh' ? '港理工硕士 · QS #50' : 'PolyU MSc · QS #50',
                  },
                  {
                    k: lang === 'zh' ? '前沿 0→1 实战' : 'Frontier AI Venture',
                    v: lang === 'zh' ? '无限画布与 SKILL 共创' : 'Canvas & SKILL Studio',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F8F9FB] px-3.5 py-2.5 ring-1 ring-[#0A0C10]/6"
                  >
                    <div className="font-mono text-[10.5px] text-[#5A606E]">{item.k}</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#0A0C10]">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 overflow-hidden border-y border-[#0A0C10]/8 bg-[#F8F9FB] py-6 select-none sm:mt-28">
        <div
          ref={marqueeRef}
          className="flex w-max items-center gap-12 whitespace-nowrap font-display text-5xl font-semibold tracking-[-0.04em] will-change-transform sm:text-7xl"
        >
          {[
            'AI PRODUCT LEADERSHIP',
            'INFINITE CANVAS & SKILL',
            '12,786 ACTIVE USERS',
            '¥3M+ ANNUAL SAVINGS',
            '15-PERSON TEAM OPS',
            'POLYU MSC · QS #50',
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
