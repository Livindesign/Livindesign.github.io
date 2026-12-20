import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CaretDown } from '@phosphor-icons/react'
import type { ExperienceItem, Lang } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface ExperienceSpotlightProps {
  experiences: ExperienceItem[]
  lang: Lang
}

/**
 * 顶级创意工作室风“巨幅水印视差 + 光轨聚焦履历”：
 * - 背景层：超大低对比年份水印随滚动垂直视差缓慢移动
 * - 前景层：通栏瑞士发丝横轨，悬停/点击丝滑展开完整业绩与视觉缩影
 */
export function ExperienceSpotlight({ experiences, lang }: ExperienceSpotlightProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !watermarkRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        watermarkRef.current,
        { yPercent: -12 },
        {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const activeExp = experiences[activeIdx] || experiences[0]

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#0A0C10]/10 bg-white py-24 sm:py-32 lg:py-44"
    >
      {/* 巨幅年份轮廓视差水印 */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2vw] top-10 select-none font-display font-bold leading-none tracking-[-0.06em] stroke-display opacity-75 will-change-transform"
        style={{ fontSize: 'clamp(9rem, 24vw, 24rem)' }}
      >
        {activeExp?.yearMark || '2025'}
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              className="font-display font-semibold tracking-[-0.04em] text-[#0A0C10]"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 4rem)', lineHeight: 1.04 }}
            >
              {lang === 'zh' ? '14 年演进轨迹' : '14-Year Trajectory'}
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-[#5A606E] lg:col-span-5">
            {lang === 'zh'
              ? '悬停或点击每一段节点，展开该阶段的团队规模、业务挑战与关键量化交付。'
              : 'Hover or select any milestone to inspect scope, team leadership, and verified impact.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* 左侧：动态悬停预览视觉窗（桌面端） */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            <div className="gallery-shadow overflow-hidden rounded-2xl border border-[#0A0C10]/10 bg-[#F8F9FB]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeExp?.id}
                    src={activeExp?.previewImage || './images/hero-studio.jpg'}
                    alt=""
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="border-t border-[#0A0C10]/8 bg-white px-5 py-4">
                <div className="font-mono text-[11px] text-[#0047FF]">{activeExp?.period}</div>
                <div className="mt-1 font-display text-base font-semibold text-[#0A0C10]">
                  {activeExp ? (lang === 'zh' ? activeExp.company.zh : activeExp.company.en) : ''}
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：瑞士极简发丝横轨展开列表 */}
          <div className="divide-y divide-[#0A0C10]/12 border-y border-[#0A0C10]/12 lg:col-span-8">
            {experiences.map((exp, idx) => {
              const isOpen = idx === activeIdx
              return (
                <div
                  key={exp.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer py-6 transition-colors duration-300 sm:py-8 ${
                    isOpen ? 'bg-transparent' : 'opacity-72 hover:opacity-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-mono text-xs font-medium text-[#0047FF] tabular-nums">
                        {exp.period}
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0C10] sm:text-2xl">
                        {lang === 'zh' ? exp.company.zh : exp.company.en}
                      </h3>
                      {exp.badge && (
                        <span className="rounded-full bg-[#0047FF]/8 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0047FF]">
                          {lang === 'zh' ? exp.badge.zh : exp.badge.en}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden font-mono text-xs text-[#5A606E] sm:inline">
                        {lang === 'zh' ? exp.location.zh : exp.location.en}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0C10]/12 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 border-[#0A0C10] bg-[#0A0C10] text-white' : 'text-[#0A0C10]'
                        }`}
                      >
                        <CaretDown size={14} weight="regular" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 text-sm font-medium text-[#5A606E]">
                    {lang === 'zh' ? exp.role.zh : exp.role.en}
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5">
                          <p className="text-[14.5px] leading-relaxed text-[#5A606E]">
                            {lang === 'zh' ? exp.context.zh : exp.context.en}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {exp.highlights.map((hl, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-3 text-[14.5px] leading-[1.72] text-[#1E2430]"
                              >
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0047FF]" />
                                <span>{lang === 'zh' ? hl.zh : hl.en}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
