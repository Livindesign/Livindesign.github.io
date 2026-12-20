import { ArrowUpRight, Stack } from '@phosphor-icons/react'
import type { Lang, ProjectItem } from '../types/portfolio'

interface HorizontalWorksCinemaProps {
  projects: ProjectItem[]
  lang: Lang
  onSelectProject: (project: ProjectItem) => void
}

/**
 * 钴蓝极简科技风 · 层叠吸附视差代表作大卡（Sticky Stacking Case Cards）：
 * - 摒弃横向拦截滚动，改为原生 120Hz 垂直滚动层叠吸附，滚动时后一张丝滑推上覆压前一张
 * - 黑曜石 / 冰川纯白 / 深海钴黑 / 钛雾银灰 四重高定材质交替节奏，点击即展开 5 步交互架构蓝图
 */
export function HorizontalWorksCinema({
  projects,
  lang,
  onSelectProject,
}: HorizontalWorksCinemaProps) {
  const cardThemes = [
    {
      shell:
        'bg-[#0A0C10] text-white border border-white/10 shadow-[0_24px_64px_-20px_rgba(10,12,16,0.42)]',
      accentText: 'text-[#60A5FA]',
      subText: 'text-white/72',
      mutedText: 'text-white/50',
      chip: 'bg-white/8 text-white/88 border border-white/12',
      metricBox: 'bg-white/6 border border-white/10',
      btn: 'bg-white text-[#0A0C10] hover:bg-[#0047FF] hover:text-white',
    },
    {
      shell:
        'bg-white text-[#0A0C10] border border-[#0A0C10]/10 shadow-[0_24px_64px_-22px_rgba(10,12,16,0.16)]',
      accentText: 'text-[#0047FF]',
      subText: 'text-[#4B5160]',
      mutedText: 'text-[#5A606E]',
      chip: 'bg-[#F4F6FA] text-[#0A0C10] border border-[#0A0C10]/8',
      metricBox: 'bg-[#F8F9FB] border border-[#0A0C10]/8',
      btn: 'bg-[#0A0C10] text-white hover:bg-[#0047FF]',
    },
    {
      shell:
        'bg-[#0D1526] text-white border border-[#60A5FA]/15 shadow-[0_24px_64px_-20px_rgba(13,21,38,0.44)]',
      accentText: 'text-[#60A5FA]',
      subText: 'text-white/74',
      mutedText: 'text-white/52',
      chip: 'bg-white/8 text-white/88 border border-white/12',
      metricBox: 'bg-white/6 border border-white/10',
      btn: 'bg-white text-[#0A0C10] hover:bg-[#0047FF] hover:text-white',
    },
    {
      shell:
        'bg-[#F1F4F9] text-[#0A0C10] border border-[#0A0C10]/10 shadow-[0_24px_64px_-22px_rgba(10,12,16,0.14)]',
      accentText: 'text-[#0047FF]',
      subText: 'text-[#4B5160]',
      mutedText: 'text-[#5A606E]',
      chip: 'bg-white text-[#0A0C10] border border-[#0A0C10]/8',
      metricBox: 'bg-white border border-[#0A0C10]/8',
      btn: 'bg-[#0A0C10] text-white hover:bg-[#0047FF]',
    },
  ]

  return (
    <section id="works" className="relative bg-[#F8F9FB] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* 区块抬头 */}
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#0A0C10] ring-1 ring-[#0A0C10]/8 uppercase">
              <Stack size={13} className="text-[#0047FF]" />
              <span>SELECTED EXHIBITION · 代表作全案栈</span>
            </div>
            <h2
              className="mt-4 font-display font-semibold tracking-[-0.04em] text-[#0A0C10]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.8rem)', lineHeight: 1.04 }}
            >
              {lang === 'zh' ? '核心代表作与架构实践' : 'Selected Case Studies'}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5A606E]">
            {lang === 'zh'
              ? '向下滚动依次解锁 4 份代表作：夸派 AI 中台、AI 短剧无限画布、58 二手车增长重构与企业 OA 算力审批。点击卡片可查阅 5 步交互架构蓝图。'
              : 'Scroll to step through 4 flagship case studies—click any card to inspect its interactive 5-stage architecture blueprint.'}
          </p>
        </div>

        {/* 层叠吸附大卡栈 */}
        <div className="space-y-8 pb-8">
          {projects.map((project, idx) => {
            const theme = cardThemes[idx % cardThemes.length]
            const topOffset = 88 + idx * 22

            return (
              <article
                key={project.id}
                style={{ top: `${topOffset}px` }}
                className={`sticky overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12 ${theme.shell}`}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* 左 6 栏：结构化项目综述、指标与蓝图按钮 */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] uppercase">
                        <span className={theme.accentText}>
                          {String(idx + 1).padStart(2, '0')} /{' '}
                          {lang === 'zh' ? project.category.zh : project.category.en}
                        </span>
                        <span className={theme.mutedText}>{project.year}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold leading-[1.18] tracking-tight sm:text-3xl lg:text-[34px]">
                        {lang === 'zh' ? project.title.zh : project.title.en}
                      </h3>

                      <p className={`mt-2 text-xs font-medium ${theme.mutedText}`}>
                        {lang === 'zh' ? project.role.zh : project.role.en}
                      </p>

                      <p className={`mt-4 text-[14.5px] leading-[1.82] ${theme.subText}`}>
                        {lang === 'zh' ? project.summary.zh : project.summary.en}
                      </p>

                      {/* 4 项量化指标微卡 */}
                      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {project.metrics.slice(0, 4).map((m, mIdx) => (
                          <div
                            key={mIdx}
                            className={`rounded-2xl px-3.5 py-3 ${theme.metricBox}`}
                          >
                            <div className="font-display text-lg font-semibold tracking-tight tabular-nums">
                              {m.value}
                            </div>
                            <div className={`mt-0.5 text-[10.5px] leading-snug ${theme.mutedText}`}>
                              {lang === 'zh' ? m.label.zh : m.label.en}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 font-mono text-[10.5px] ${theme.chip}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${theme.btn}`}
                      >
                        <span>
                          {lang === 'zh' ? '查看 5 步架构蓝图' : 'Open 5-Step Blueprint'}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>

                  {/* 右 6 栏：全出血大幅项目视觉封面 */}
                  <div
                    onClick={() => onSelectProject(project)}
                    data-cursor-label={lang === 'zh' ? '展开案例' : 'EXPLORE'}
                    className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[24px] bg-black/15 lg:col-span-6"
                  >
                    <img
                      src={project.coverImage}
                      alt={lang === 'zh' ? project.title.zh : project.title.en}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
