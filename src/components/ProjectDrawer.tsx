import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from '@phosphor-icons/react'
import type { Lang, ProjectItem } from '../types/portfolio'
import { ArchitectureBlueprint } from './ArchitectureBlueprint'

interface ProjectDrawerProps {
  project: ProjectItem | null
  lang: Lang
  onClose: () => void
}

export function ProjectDrawer({ project, lang, onClose }: ProjectDrawerProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0)

  useEffect(() => {
    setActiveImgIdx(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  const gallery = project
    ? Array.from(new Set([project.coverImage, ...(project.galleryImages || [])].filter(Boolean)))
    : []

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'zh' ? project.title.zh : project.title.en}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0D12]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col bg-[#F7F8FA] shadow-2xl"
          >
            {/* 顶部固定操作栏 */}
            <div className="flex items-center justify-between border-b border-[#0B0D12]/10 bg-white px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-xs text-[#525866]">
                <span className="text-[#0047FF]">
                  {lang === 'zh' ? project.category.zh : project.category.en}
                </span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <div className="flex items-center gap-2.5">
                {project.externalLink && (
                  <a
                    href={project.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0B0D12]/15 bg-white px-3.5 text-xs font-medium text-[#0B0D12] hover:border-[#0047FF] hover:text-[#0047FF]"
                  >
                    <span>{lang === 'zh' ? '访问链接' : 'Live Link'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭案例详情"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0B0D12]/12 bg-white text-[#0B0D12] transition-colors hover:bg-[#0B0D12] hover:text-white"
                >
                  <X size={16} weight="regular" />
                </button>
              </div>
            </div>

            {/* 可滚动详情正文 */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#0B0D12] sm:text-4xl">
                {lang === 'zh' ? project.title.zh : project.title.en}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#525866]">
                {lang === 'zh' ? project.subtitle.zh : project.subtitle.en}
              </p>
              <div className="mt-4 font-mono text-xs text-[#525866]">
                {lang === 'zh' ? project.role.zh : project.role.en}
              </div>

              {/* 视觉画廊 */}
              {gallery.length > 0 && (
                <div className="mt-7">
                  <div className="overflow-hidden rounded-2xl border border-[#0B0D12]/10 bg-white">
                    <img
                      src={gallery[activeImgIdx] || gallery[0]}
                      alt={lang === 'zh' ? project.title.zh : project.title.en}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  {gallery.length > 1 && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {gallery.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImgIdx(idx)}
                          className={`relative h-16 w-26 shrink-0 overflow-hidden rounded-lg border transition-all ${
                            activeImgIdx === idx
                              ? 'border-[#0047FF] ring-2 ring-[#0047FF]/25'
                              : 'border-[#0B0D12]/12 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 关键验证指标栅格 */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#0B0D12]/8 bg-white p-4"
                  >
                    <div className="font-display text-xl font-semibold text-[#0B0D12] tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-[#525866]">
                      {lang === 'zh' ? m.label.zh : m.label.en}
                    </div>
                  </div>
                ))}
              </div>

              {/* 交互式系统架构蓝图（可点击节点拆解） */}
              {project.blueprintSteps && project.blueprintSteps.length > 0 && (
                <ArchitectureBlueprint
                  title={project.blueprintTitle}
                  steps={project.blueprintSteps}
                  lang={lang}
                />
              )}

              {/* 结构化复盘：痛点 / 架构方法 / 业务结果 */}
              <div className="mt-9 space-y-6">
                <div className="rounded-2xl border border-[#0B0D12]/8 bg-white p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0047FF]">
                    {lang === 'zh' ? '01 / 背景与核心痛点' : '01 / Problem & Friction'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#27303F]">
                    {lang === 'zh' ? project.challenge.zh : project.challenge.en}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0B0D12]/8 bg-white p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0047FF]">
                    {lang === 'zh' ? '02 / 体验架构与落地方案' : '02 / Architecture & Execution'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#27303F]">
                    {lang === 'zh' ? project.approach.zh : project.approach.en}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0047FF]/20 bg-[#0047FF]/[0.03] p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0047FF]">
                    {lang === 'zh' ? '03 / 可量化验证结果' : '03 / Verified Business Impact'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#0B0D12]">
                    {lang === 'zh' ? project.outcome.zh : project.outcome.en}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#0B0D12]/10 bg-white px-3 py-1 font-mono text-xs text-[#525866]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
