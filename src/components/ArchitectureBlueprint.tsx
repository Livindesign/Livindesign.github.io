import { useState } from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import type { BilingualText, BlueprintStep, Lang } from '../types/portfolio'

interface ArchitectureBlueprintProps {
  title?: BilingualText
  steps: BlueprintStep[]
  lang: Lang
}

/**
 * 瑞士极简可点击系统架构蓝图：
 * 将简历里最硬核的业务架构、5 步 SKILL 流水线与审批状态机做成可交互节点图，
 * 点击任意节点立即展开该环节的设计规格与量化结果（纯轻量状态切换，零性能损耗）。
 */
export function ArchitectureBlueprint({
  title,
  steps,
  lang,
}: ArchitectureBlueprintProps) {
  const defaultIdx = Math.max(
    0,
    steps.findIndex((s) => s.highlight)
  )
  const [activeIdx, setActiveIdx] = useState(defaultIdx)
  const activeStep = steps[activeIdx] || steps[0]

  if (!steps.length) return null

  return (
    <div className="mt-8 rounded-2xl border border-[#0A0C10]/10 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0C10]/8 pb-3.5">
        <span className="font-mono text-xs font-medium text-[#0047FF]">
          {title
            ? lang === 'zh'
              ? title.zh
              : title.en
            : lang === 'zh'
              ? '系统架构与流程蓝图'
              : 'System Architecture Blueprint'}
        </span>
        <span className="font-mono text-[11px] text-[#5A606E]">
          {lang === 'zh' ? '点击节点查看细节' : 'Select node to inspect'}
        </span>
      </div>

      {/* 节点流横轨 */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
        {steps.map((s, idx) => {
          const selected = idx === activeIdx
          return (
            <div key={s.step} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-200 ${
                  selected
                    ? 'border-[#0047FF] bg-[#0047FF]/[0.045] ring-2 ring-[#0047FF]/15'
                    : s.highlight
                      ? 'border-[#0047FF]/30 bg-[#F8FAFF] hover:border-[#0047FF]'
                      : 'border-[#0A0C10]/10 bg-[#F8F9FB] hover:border-[#0A0C10]/30 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      selected || s.highlight ? 'text-[#0047FF]' : 'text-[#5A606E]'
                    }`}
                  >
                    {s.step}
                  </span>
                  {s.highlight && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0047FF]" />
                  )}
                </div>

                <div className="mt-2.5 font-display text-[13px] font-semibold leading-snug text-[#0A0C10]">
                  {lang === 'zh' ? s.title.zh : s.title.en}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-[#5A606E]">
                  {lang === 'zh' ? s.brief.zh : s.brief.en}
                </div>
              </button>

              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden items-center px-0.5 text-[#0A0C10]/25 sm:flex"
                >
                  <ArrowRight size={12} weight="bold" />
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* 节点详情规格条 */}
      {activeStep && (
        <div className="mt-4 rounded-xl border border-[#0A0C10]/8 bg-[#F8F9FB] px-4 py-3.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#0047FF]">
            <span>NODE {activeStep.step}</span>
            <span>·</span>
            <span className="font-semibold text-[#0A0C10]">
              {lang === 'zh' ? activeStep.title.zh : activeStep.title.en}
            </span>
          </div>
          <p className="mt-1.5 text-[13.5px] leading-[1.72] text-[#27303F]">
            {lang === 'zh' ? activeStep.detail.zh : activeStep.detail.en}
          </p>
        </div>
      )}
    </div>
  )
}
