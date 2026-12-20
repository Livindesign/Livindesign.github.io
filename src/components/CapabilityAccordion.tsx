import { useState } from 'react'
import type { CapabilityCard, Lang } from '../types/portfolio'

interface CapabilityAccordionProps {
  capabilities: CapabilityCard[]
  lang: Lang
}

/**
 * 物理展开式建筑玻璃手风琴展墙：
 * 桌面端 4 片竖幕悬停丝滑扩张至主幅，移动端自动切为垂直手风琴，摆脱普通网格模板感。
 */
export function CapabilityAccordion({ capabilities, lang }: CapabilityAccordionProps) {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section id="capabilities" className="relative bg-[#F8F9FB] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            className="font-display font-semibold tracking-[-0.04em] text-[#0A0C10]"
            style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.04 }}
          >
            {lang === 'zh' ? '能力与方法论展墙' : 'Core Craft & Systems'}
          </h2>
          <p className="max-w-[40ch] text-sm leading-relaxed text-[#5A606E]">
            {lang === 'zh'
              ? '打通 AI 产品架构、代码级原型验证与跨职能团队治理。'
              : 'Connecting AI architecture, prototype-first engineering, and design leadership.'}
          </p>
        </div>

        {/* 桌面端横向展开手风琴 / 移动端竖向卡片 */}
        <div className="flex flex-col gap-4 lg:h-[480px] lg:flex-row">
          {capabilities.map((cap, idx) => {
            const active = idx === activeIdx
            return (
              <div
                key={cap.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 ${
                  active
                    ? 'border-[#0A0C10]/16 bg-white shadow-[0_24px_64px_-24px_rgba(10,12,16,0.14)] lg:flex-[2.6]'
                    : 'border-[#0A0C10]/8 bg-white/55 hover:bg-white/85 lg:flex-[1]'
                }`}
              >
                {/* 顶部索引与核心指标 */}
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-mono text-xs font-medium ${
                      active ? 'text-[#0047FF]' : 'text-[#5A606E]'
                    }`}
                  >
                    {cap.indexLabel}
                  </span>
                  {cap.statValue && (
                    <div
                      className={`text-right transition-opacity duration-300 ${
                        active ? 'opacity-100' : 'opacity-45 lg:opacity-0'
                      }`}
                    >
                      <div className="font-display text-2xl font-semibold text-[#0047FF] tabular-nums">
                        {cap.statValue}
                      </div>
                      {cap.statLabel && (
                        <div className="font-mono text-[10.5px] text-[#5A606E]">
                          {lang === 'zh' ? cap.statLabel.zh : cap.statLabel.en}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 中部标题与详情 */}
                <div className="mt-8 lg:mt-auto">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0C10] sm:text-2xl">
                    {lang === 'zh' ? cap.title.zh : cap.title.en}
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      active
                        ? 'mt-4 max-h-96 opacity-100'
                        : 'mt-3 max-h-40 opacity-80 lg:mt-0 lg:max-h-0 lg:opacity-0'
                    }`}
                  >
                    <p className="max-w-[46ch] text-[14.5px] leading-[1.76] text-[#5A606E]">
                      {lang === 'zh' ? cap.description.zh : cap.description.en}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {cap.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg bg-[#F8F9FB] px-2.5 py-1 font-mono text-[11px] text-[#0A0C10] ring-1 ring-[#0A0C10]/8"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 底部激活动态钴蓝指示条 */}
                <div
                  className={`mt-6 h-[2px] w-full origin-left bg-[#0047FF] transition-transform duration-500 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
