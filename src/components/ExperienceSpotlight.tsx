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
 * 全宽瑞士建筑风演进轨迹纯列表：
 * 移除多余左侧配图，聚焦清晰的时间线、公司角色与量化交付；
 * 背景保留低对比超大年份视差水印，点击或悬停平滑展开详情。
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
        { yPercent: -10 },
        {
          yPercent: 14,
          ease: 'none',
          force3D: true,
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
      className="relative overflow-hidden border-t border-[#0A0C10]/10 bg-white py-24 sm:py-32 lg:py-40"
    >
      {/* 巨幅年份轮廓视差水印 */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2vw] top-8 select-none font-display font-bold leading-none tracking-[-0.06em] stroke-display opacity-65 will-change-transform"
        style={{ fontSize: 'clamp(9rem, 22vw, 22rem)' }}
      >
        {activeExp?.yearMark || '2025'}
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            className="font-display font-semibold tracking-[-0.04em] text-[#0A0C10]"
            style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.9rem)', lineHeight: 1.04 }}
          >
            {lang === 'zh' ? '14 年演进轨迹' : '14-Year Trajectory'}
          </h2>
          <p className="max-w-[42ch] text-[14.5px] leading-relaxed text-[#5A606E]">
            {lang === 'zh'
              ? '点击或悬停任意节点，展开该阶段的团队规模、业务挑战与关键量化交付。'
              : 'Select any milestone to expand team scope, challenges, and verified outcomes.'}
          </p>
        </div>

        {/* 全宽极简瑞士发丝横轨列表 */}
        <div className="divide-y divide-[#0A0C10]/12 border-y border-[#0A0C10]/12">
          {experiences.map((exp, idx) => {
            const isOpen = idx === activeIdx
            return (
              <div
                key={exp.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer py-7 transition-opacity duration-300 sm:py-8 ${
                  isOpen ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-12 md:gap-6">
                  {/* 左：时间与地点 */}
                  <div className="md:col-span-3">
                    <div className="font-mono text-xs font-medium text-[#0047FF] tabular-nums">
                      {exp.period}
                    </div>
                    <div className="mt-1 font-mono text-[11.5px] text-[#5A606E]">
                      {lang === 'zh' ? exp.location.zh : exp.location.en}
                    </div>
                  </div>

                  {/* 中：公司与角色 + 展开内容 */}
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0C10] sm:text-2xl">
                        {lang === 'zh' ? exp.company.zh : exp.company.en}
                      </h3>
                      {exp.badge && (
                        <span className="rounded-full bg-[#0047FF]/8 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0047FF]">
                          {lang === 'zh' ? exp.badge.zh : exp.badge.en}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 text-sm font-medium text-[#5A606E]">
                      {lang === 'zh' ? exp.role.zh : exp.role.en}
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4">
                            <p className="text-[14.5px] leading-relaxed text-[#5A606E]">
                              {lang === 'zh' ? exp.context.zh : exp.context.en}
                            </p>
                            <ul className="mt-4 space-y-2.5">
                              {exp.highlights.map((hl, hIdx) => (
                                <li
                                  key={hIdx}
                                  className="flex items-start gap-3 text-[14.5px] leading-[1.74] text-[#1E2430]"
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

                  {/* 右：展开指示器 */}
                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0C10]/12 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 border-[#0A0C10] bg-[#0A0C10] text-white'
                          : 'text-[#0A0C10]'
                      }`}
                    >
                      <CaretDown size={14} weight="regular" />
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
