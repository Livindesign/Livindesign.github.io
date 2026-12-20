import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import type { Lang, ProjectItem } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface HorizontalWorksCinemaProps {
  projects: ProjectItem[]
  lang: Lang
  onSelectProject: (project: ProjectItem) => void
}

/**
 * 极速 120fps 横向巡游作品画廊：
 * - 纯 GPU translate3d 横移 + 内部封面图反向视差；
 * - 去除触发重绘的 skewX 与滚动卡片内 backdrop-blur，且用 ref 防止每帧触发 React 状态重渲染。
 */
export function HorizontalWorksCinema({
  projects,
  lang,
  onSelectProject,
}: HorizontalWorksCinemaProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const activeIdxRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !trackRef.current || projects.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current!
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getDistance() + 240}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`
              }
              const idx = Math.min(
                projects.length - 1,
                Math.floor(self.progress * projects.length)
              )
              if (idx !== activeIdxRef.current) {
                activeIdxRef.current = idx
                setActiveIndex(idx)
              }
            },
          },
        })

        // 每张卡片内部封面图横向反向视差（纯 GPU transform）
        const cards = gsap.utils.toArray<HTMLElement>('.cinema-work-card')
        cards.forEach((card) => {
          const img = card.querySelector<HTMLElement>('.cinema-parallax-img')
          if (!img) return
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.1 },
            {
              xPercent: 6,
              scale: 1.04,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          )
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [projects, reduceMotion])

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F9FB] py-20 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-between lg:py-0"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 pt-4 sm:px-8 lg:px-12 lg:pt-24">
        <h2
          className="font-display font-semibold tracking-[-0.04em] text-[#0A0C10]"
          style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.8rem)', lineHeight: 1.02 }}
        >
          {lang === 'zh' ? '精选作品画廊' : 'Selected Exhibition'}
        </h2>

        <div className="flex items-center gap-4 font-mono text-xs text-[#5A606E]">
          <span className="hidden lg:inline">
            {lang === 'zh' ? '向下滚轮横向巡游' : 'Scroll vertically to pan'}
          </span>
          <span className="rounded-full border border-[#0A0C10]/12 bg-white px-3.5 py-1.5 text-[#0A0C10] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="mt-10 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-12 will-change-transform"
        >
          {projects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              data-cursor-label={lang === 'zh' ? '展开案例' : 'EXPLORE'}
              className="cinema-work-card group relative w-full shrink-0 cursor-pointer overflow-hidden rounded-[24px] border border-[#0A0C10]/10 bg-white shadow-[0_18px_48px_-22px_rgba(10,12,16,0.12)] transition-shadow duration-300 hover:shadow-[0_26px_64px_-20px_rgba(10,12,16,0.18)] lg:w-[74vw] lg:max-w-[980px]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative overflow-hidden bg-[#EEF1F5] lg:col-span-7">
                  <div className="aspect-[16/10] w-full overflow-hidden lg:h-[54vh] lg:min-h-[400px] lg:max-h-[540px] lg:aspect-auto">
                    <img
                      src={project.coverImage}
                      alt={lang === 'zh' ? project.title.zh : project.title.en}
                      className="cinema-parallax-img h-full w-full object-cover object-center will-change-transform"
                    />
                  </div>
                  <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0A0C10] ring-1 ring-[#0A0C10]/10">
                    <span className="text-[#0047FF]">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[#0A0C10]/25">/</span>
                    <span>{project.year}</span>
                  </div>
                </div>

                <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#0047FF]">
                        {lang === 'zh' ? project.category.zh : project.category.en}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0C10]/12 text-[#0A0C10] transition-colors duration-300 group-hover:border-[#0047FF] group-hover:bg-[#0047FF] group-hover:text-white">
                        <ArrowUpRight size={17} weight="regular" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold leading-[1.18] tracking-tight text-[#0A0C10] sm:text-[28px]">
                      {lang === 'zh' ? project.title.zh : project.title.en}
                    </h3>

                    <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5A606E]">
                      {lang === 'zh' ? project.summary.zh : project.summary.en}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#F8F9FB] px-2.5 py-1 font-mono text-[11px] text-[#5A606E] ring-1 ring-[#0A0C10]/6"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#0A0C10]/10 pt-5">
                    {project.metrics.slice(0, 2).map((m, mIdx) => (
                      <div key={mIdx}>
                        <div className="font-display text-2xl font-semibold tracking-tight text-[#0A0C10] tabular-nums">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5A606E]">
                          {lang === 'zh' ? m.label.zh : m.label.en}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto hidden w-full max-w-[1400px] items-center gap-6 px-12 pb-8 lg:flex">
        <span className="font-mono text-[11px] text-[#5A606E]">INDEX</span>
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#0A0C10]/10">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-[#0047FF] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <span className="font-mono text-[11px] text-[#0A0C10]">
          {projects[activeIndex]
            ? lang === 'zh'
              ? projects[activeIndex].category.zh
              : projects[activeIndex].category.en
            : ''}
        </span>
      </div>
    </section>
  )
}
