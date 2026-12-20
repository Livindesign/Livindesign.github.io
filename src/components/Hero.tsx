import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react'
import type { Lang, ProfileData } from '../types/portfolio'
import { Hero3DScene } from './Hero3DScene'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  profile: ProfileData
  lang: Lang
  ready: boolean
}

/**
 * 全屏沉浸式白系 3D 首屏：
 * - 底层：实时 WebGL 折面光学玻璃雕塑 + 双陀螺环轨 + 微距粒子场
 * - 前景：巨幅两行建筑排版，随滚动双向错位视差漂移（左移/右移）
 */
export function Hero({ profile, lang, ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !ready) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.11,
        ease: 'power4.out',
      })

      gsap.from('.hero-meta', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
      })

      // 滚动时第一行向左、第二行向右双向视差漂移
      gsap.to('.hero-shift-left', {
        xPercent: -9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-shift-right', {
        xPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion, ready, lang])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="studio-canvas-bg relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* 实时交互 3D WebGL 折面晶体装置 */}
      <Hero3DScene />

      {/* 顶部极简建筑坐标 */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="hero-meta flex items-center gap-2.5 font-mono text-[11.5px] text-[#5A606E]">
          <span className="h-2 w-2 rounded-full bg-[#0047FF]" />
          <span>{lang === 'zh' ? profile.roleTitle.zh : profile.roleTitle.en}</span>
        </div>
        <div className="hero-meta hidden font-mono text-[11.5px] text-[#5A606E] sm:block">
          {lang === 'zh' ? profile.location.zh : profile.location.en}
        </div>
      </div>

      {/* 中央巨幅建筑排版（双向错位视差） */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-10 sm:px-8 lg:px-12">
        <h1
          className="font-display font-semibold tracking-[-0.045em] text-[#0A0C10]"
          style={{
            fontSize: 'clamp(3.15rem, 8.2vw, 8.4rem)',
            lineHeight: 0.98,
          }}
        >
          <span className="hero-shift-left block overflow-hidden pb-2">
            <span className="hero-line-inner block">
              {lang === 'zh' ? profile.heroHeadlineLine1.zh : profile.heroHeadlineLine1.en}
            </span>
          </span>
          <span className="hero-shift-right block overflow-hidden pb-2">
            <span className="hero-line-inner flex flex-wrap items-center gap-x-4">
              <span className="stroke-display-strong hidden font-light sm:inline">
                {lang === 'zh' ? '0→1' : '01'}
              </span>
              <span>
                {lang === 'zh' ? profile.heroHeadlineLine2.zh : profile.heroHeadlineLine2.en}
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-meta mt-9 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p className="max-w-[44ch] rounded-2xl bg-white/65 p-4 text-[15px] leading-[1.75] text-[#2B313E] backdrop-blur-md ring-1 ring-[#0A0C10]/6 lg:col-span-5">
            {lang === 'zh' ? profile.heroSubtext.zh : profile.heroSubtext.en}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-7 lg:justify-end">
            <MagneticButton
              href="#works"
              className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0A0C10] px-7 text-sm font-medium text-white shadow-lg shadow-[#0A0C10]/12 transition-colors duration-300 hover:bg-[#0047FF]"
            >
              <span>{lang === 'zh' ? '进入作品画廊' : 'Enter Gallery'}</span>
              <ArrowDownRight size={16} weight="regular" />
            </MagneticButton>

            <MagneticButton
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-[#0A0C10]/16 bg-white/85 px-6 text-sm font-medium text-[#0A0C10] backdrop-blur-md transition-colors duration-300 hover:border-[#0A0C10]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} weight="regular" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* 底部极简指标与滚动提示 */}
      <div className="hero-meta relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-[#0A0C10]/10 px-5 pt-5 text-xs text-[#5A606E] sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-6 font-mono tabular-nums">
          <span>
            <strong className="font-semibold text-[#0A0C10]">12,786</strong>{' '}
            {lang === 'zh' ? '企业 AI 活跃' : 'AI Active'}
          </span>
          <span>
            <strong className="font-semibold text-[#0A0C10]">120W+</strong>{' '}
            {lang === 'zh' ? '年出图规模' : 'Assets/Yr'}
          </span>
          <span>
            <strong className="font-semibold text-[#0047FF]">64.3%</strong>{' '}
            {lang === 'zh' ? '审核通过率' : 'Approval'}
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span>{lang === 'zh' ? '向下滚动探索' : 'Scroll to Explore'}</span>
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#0047FF]" />
        </div>
      </div>
    </section>
  )
}
