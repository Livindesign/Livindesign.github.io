import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowCounterClockwise,
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle,
  CloudArrowUp,
  DownloadSimple,
  FolderOpen,
  Image as ImageIcon,
  LockSimple,
  Plus,
  SignOut,
  Trash,
  UploadSimple,
  User,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import type {
  ExperienceItem,
  GitHubSyncConfig,
  PortfolioData,
  PrivateContactPayload,
  ProjectItem,
} from '../types/portfolio'
import { processUploadedImage } from '../utils/imageUpload'
import {
  loadGitHubConfig,
  publishPortfolioToGitHub,
  saveGitHubConfig,
} from '../utils/githubSync'
import { encryptPrivateVault, sha256Hex } from '../utils/security'
import { downloadPortfolioJson } from '../utils/storage'

export type StudioTab = 'works' | 'profile' | 'experience' | 'security' | 'publish'

interface StudioDrawerProps {
  open: boolean
  initialTab?: StudioTab
  data: PortfolioData
  onChange: (next: PortfolioData) => void
  onResetDefault: () => void
  onLogout: () => void
  onClose: () => void
}

const inputCls =
  'w-full rounded-lg border border-[#0A0C10]/16 bg-white px-3 py-2 text-sm text-[#0A0C10] placeholder:text-[#5A606E]/60 focus:border-[#0047FF] focus:outline-none focus:ring-2 focus:ring-[#0047FF]/15'
const labelCls = 'mb-1.5 block text-xs font-medium text-[#2B313E]'

export function StudioDrawer({
  open,
  initialTab = 'works',
  data,
  onChange,
  onResetDefault,
  onLogout,
  onClose,
}: StudioDrawerProps) {
  const [tab, setTab] = useState<StudioTab>(initialTab)
  const [selectedProjIdx, setSelectedProjIdx] = useState(0)
  const [selectedExpIdx, setSelectedExpIdx] = useState(0)
  const [ghConfig, setGhConfig] = useState<GitHubSyncConfig>(() => loadGitHubConfig())
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err' | 'info'; text: string } | null>(null)
  const [publishing, setPublishing] = useState(false)

  // 安全设置本地表单状态（明文仅在加密瞬间存在于内存，不写盘不入库）
  const [newAdminPass, setNewAdminPass] = useState('')
  const [vaultPasscode, setVaultPasscode] = useState('')
  const [vaultForm, setVaultForm] = useState<PrivateContactPayload>({
    email: '',
    phone: '',
    wechat: '',
    resumeCnUrl: '',
    resumeEnUrl: '',
    note: '仅限本次面试沟通使用，请勿二次传播。',
  })

  useEffect(() => {
    if (open) setTab(initialTab)
  }, [open, initialTab])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const updateData = (mutator: (draft: PortfolioData) => void) => {
    const draft: PortfolioData = JSON.parse(JSON.stringify(data))
    mutator(draft)
    draft.updatedAt = new Date().toISOString().slice(0, 10)
    onChange(draft)
  }

  const handleImageFile = async (
    file: File | undefined,
    onLoaded: (dataUrl: string) => void
  ) => {
    if (!file) return
    try {
      setStatusMsg({ type: 'info', text: '正在优化并压缩图片...' })
      const processed = await processUploadedImage(file)
      onLoaded(processed.dataUrl)
      setStatusMsg({
        type: 'ok',
        text: `已导入图片（${processed.width}×${processed.height}，约 ${processed.sizeKb} KB）`,
      })
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : '图片处理失败',
      })
    }
  }

  const addNewProject = () => {
    const newProj: ProjectItem = {
      id: `project-${Date.now().toString(36)}`,
      year: String(new Date().getFullYear()),
      category: { zh: 'AI 产品 / 体验设计', en: 'AI Product / UX' },
      title: { zh: '未命名新作品项目', en: 'Untitled New Case Study' },
      subtitle: {
        zh: '一句话说明该项目解决的核心业务与体验问题',
        en: 'One-line summary of the problem and value delivered',
      },
      role: { zh: '产品与体验负责人', en: 'Product & UX Lead' },
      summary: {
        zh: '在此填写项目核心摘要，展示在首页横向作品画廊中。',
        en: 'Short case study summary shown on the exhibition card.',
      },
      challenge: {
        zh: '描述项目启动时的业务阻塞与用户痛点。',
        en: 'Describe the core user friction and business challenge.',
      },
      approach: {
        zh: '描述你的信息架构、交互设计、工作流或团队协作打法。',
        en: 'Describe your UX architecture, workflow design, and execution strategy.',
      },
      outcome: {
        zh: '描述最终上线后的量化指标、效率提升或团队沉淀结果。',
        en: 'Describe verified metrics, adoption, and measurable impact.',
      },
      coverImage: './images/hero-studio.jpg',
      galleryImages: [],
      metrics: [
        { label: { zh: '核心指标 1', en: 'Key Metric 1' }, value: '+40%' },
        { label: { zh: '核心指标 2', en: 'Key Metric 2' }, value: '0 → 1' },
      ],
      tags: ['AI Product', 'UX Architecture'],
      featured: true,
    }
    updateData((d) => {
      d.projects.unshift(newProj)
    })
    setSelectedProjIdx(0)
    setStatusMsg({ type: 'ok', text: '已创建新作品，请上传封面图并填写内容' })
  }

  const moveProject = (idx: number, dir: -1 | 1) => {
    const target = idx + dir
    if (target < 0 || target >= data.projects.length) return
    updateData((d) => {
      const [item] = d.projects.splice(idx, 1)
      d.projects.splice(target, 0, item)
    })
    setSelectedProjIdx(target)
  }

  const removeProject = (idx: number) => {
    if (data.projects.length <= 1) {
      setStatusMsg({ type: 'err', text: '至少保留 1 个作品案例' })
      return
    }
    updateData((d) => {
      d.projects.splice(idx, 1)
    })
    setSelectedProjIdx(Math.max(0, idx - 1))
    setStatusMsg({ type: 'ok', text: '已删除该作品' })
  }

  const addNewExperience = () => {
    const yearNow = String(new Date().getFullYear())
    const item: ExperienceItem = {
      id: `exp-${Date.now().toString(36)}`,
      period: `${yearNow}.01 — 至今`,
      yearMark: yearNow,
      location: { zh: '杭州', en: 'Hangzhou' },
      company: { zh: '新公司 / 机构名称', en: 'Company Name' },
      role: { zh: '产品与体验负责人', en: 'Product & UX Lead' },
      context: { zh: '一句话背景与职责范围。', en: 'Scope and team context.' },
      highlights: [
        { zh: '核心业绩与关键交付项 1。', en: 'Key outcome and deliverable 1.' },
      ],
      previewImage: './images/hero-studio.jpg',
    }
    updateData((d) => {
      d.experiences.unshift(item)
    })
    setSelectedExpIdx(0)
  }

  const handleSaveAdminPassword = async () => {
    if (newAdminPass.trim().length < 6) {
      setStatusMsg({ type: 'err', text: '管理口令至少需要 6 位字符' })
      return
    }
    const hash = await sha256Hex(newAdminPass.trim())
    updateData((d) => {
      d.security = { adminPasswordHash: hash }
    })
    setNewAdminPass('')
    setStatusMsg({
      type: 'ok',
      text: '已更新管理口令哈希（请切到「同步全网发布」推送以在全设备生效）',
    })
  }

  const handleEncryptVault = async () => {
    if (vaultPasscode.trim().length < 4) {
      setStatusMsg({ type: 'err', text: '面试官访问码至少 4 位字符' })
      return
    }
    const encrypted = await encryptPrivateVault(vaultForm, vaultPasscode.trim(), {
      zh: '请向李洋索取本次面试专属访问码',
      en: 'Request the current interview passcode from Yang Li',
    })
    updateData((d) => {
      d.privateVault = encrypted
    })
    setVaultPasscode('')
    setStatusMsg({
      type: 'ok',
      text: '已使用 AES-256 加密封存私密联系方式与简历链接！公网仅存密文，推送发布即可生效。',
    })
  }

  const handleDisableVault = () => {
    updateData((d) => {
      d.privateVault = {
        enabled: false,
        salt: '',
        iv: '',
        ciphertext: '',
        hint: {
          zh: '请向李洋本人索取最新简历',
          en: 'Contact Yang Li via LinkedIn for full resume',
        },
      }
    })
    setStatusMsg({ type: 'ok', text: '已关闭并清空面试加密保险箱' })
  }

  const handleImportJson = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioData
        if (!parsed.profile || !Array.isArray(parsed.projects)) {
          throw new Error('JSON 结构不符合作品站格式')
        }
        onChange(parsed)
        setStatusMsg({ type: 'ok', text: '已成功导入 JSON 数据' })
      } catch (err) {
        setStatusMsg({
          type: 'err',
          text: err instanceof Error ? err.message : 'JSON 解析失败',
        })
      }
    }
    reader.readAsText(file)
  }

  const handleGitHubPublish = async () => {
    setPublishing(true)
    setStatusMsg({ type: 'info', text: '正在连接 GitHub 仓库...' })
    saveGitHubConfig(ghConfig)
    try {
      const { publishedData, uploadedCount } = await publishPortfolioToGitHub(
        data,
        ghConfig,
        (msg) => setStatusMsg({ type: 'info', text: msg })
      )
      onChange(publishedData)
      setStatusMsg({
        type: 'ok',
        text: `发布成功！共上传 ${uploadedCount} 张新图片并更新 data/portfolio.json，几秒后全网自动生效。`,
      })
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'GitHub 同步失败',
      })
    } finally {
      setPublishing(false)
    }
  }

  const currentProject = data.projects[selectedProjIdx] || data.projects[0]
  const currentExp = data.experiences[selectedExpIdx] || data.experiences[0]

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[88] flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Studio Editor"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0C10]/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-5xl flex-col bg-[#F8F9FB] shadow-2xl"
          >
            {/* 顶栏 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0C10]/10 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0047FF] font-mono text-xs font-semibold text-white">
                  CMS
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0A0C10]">
                    已认证 · 个人作品站私有管理后台
                  </h2>
                  <p className="text-xs text-[#5A606E]">
                    公开访客完全看不到此入口；编辑后可一键同步推送至 GitHub 线上生效
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0A0C10]/12 bg-white px-3.5 text-xs font-medium text-[#5A606E] hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <SignOut size={14} />
                  <span>锁定退出</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭后台"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0C10]/12 bg-white text-[#0A0C10] hover:bg-[#0A0C10] hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* 标签切换 */}
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#0A0C10]/10 bg-white px-5 py-2.5 sm:px-7">
              {[
                { id: 'works', label: '作品与图片上传', icon: ImageIcon },
                { id: 'profile', label: '公开资料与指标', icon: User },
                { id: 'experience', label: '工作经历', icon: Briefcase },
                { id: 'security', label: '隐私保险箱与密码', icon: LockSimple },
                { id: 'publish', label: '同步全网发布', icon: CloudArrowUp },
              ].map((item) => {
                const Icon = item.icon
                const active = tab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as StudioTab)}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#0A0C10] text-white'
                        : 'text-[#5A606E] hover:bg-[#F8F9FB] hover:text-[#0A0C10]'
                    }`}
                  >
                    <Icon size={14} weight="regular" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            {statusMsg && (
              <div
                className={`flex items-center justify-between gap-3 border-b px-6 py-2.5 text-xs ${
                  statusMsg.type === 'ok'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : statusMsg.type === 'err'
                      ? 'border-red-200 bg-red-50 text-red-900'
                      : 'border-blue-200 bg-blue-50 text-blue-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  {statusMsg.type === 'err' ? <WarningCircle size={15} /> : <CheckCircle size={15} />}
                  <span>{statusMsg.text}</span>
                </div>
                <button type="button" onClick={() => setStatusMsg(null)} className="opacity-60 hover:opacity-100">
                  <X size={13} />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {/* TAB 1: 作品集管理与图片上传 */}
              {tab === 'works' && currentProject && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <button
                      type="button"
                      onClick={addNewProject}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0047FF] px-4 py-2.5 text-xs font-medium text-white hover:opacity-90"
                    >
                      <Plus size={15} />
                      <span>新增作品案例</span>
                    </button>

                    <div className="space-y-2">
                      {data.projects.map((p, idx) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedProjIdx(idx)}
                          className={`cursor-pointer rounded-xl border p-3 transition-all ${
                            idx === selectedProjIdx
                              ? 'border-[#0047FF] bg-white ring-2 ring-[#0047FF]/12'
                              : 'border-[#0A0C10]/10 bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={p.coverImage}
                              alt=""
                              className="h-11 w-16 shrink-0 rounded-lg bg-[#EEF1F5] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-semibold text-[#0A0C10]">
                                {p.title.zh}
                              </div>
                              <div className="mt-0.5 font-mono text-[11px] text-[#5A606E]">
                                {p.year}
                              </div>
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center justify-end gap-1 border-t border-[#0A0C10]/6 pt-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                moveProject(idx, -1)
                              }}
                              className="rounded-md p-1 text-[#5A606E] hover:bg-[#F8F9FB] hover:text-[#0A0C10]"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                moveProject(idx, 1)
                              }}
                              className="rounded-md p-1 text-[#5A606E] hover:bg-[#F8F9FB] hover:text-[#0A0C10]"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeProject(idx)
                              }}
                              className="rounded-md p-1 text-red-600 hover:bg-red-50"
                            >
                              <Trash size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5 rounded-2xl border border-[#0A0C10]/10 bg-white p-5 sm:p-6 lg:col-span-8">
                    <div>
                      <label className={labelCls}>作品封面视觉（支持本地图片上传）</label>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                        <div className="overflow-hidden rounded-xl border border-[#0A0C10]/10 bg-[#EEF1F5] sm:col-span-5">
                          <img src={currentProject.coverImage} alt="" className="aspect-[16/10] w-full object-cover" />
                        </div>
                        <div className="space-y-2.5 sm:col-span-7">
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0A0C10] px-4 py-2 text-xs font-medium text-white hover:bg-[#0047FF]">
                            <UploadSimple size={14} />
                            <span>上传本地封面图片</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageFile(e.target.files?.[0], (url) =>
                                  updateData((d) => {
                                    d.projects[selectedProjIdx].coverImage = url
                                  })
                                )
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={currentProject.coverImage}
                            onChange={(e) =>
                              updateData((d) => {
                                d.projects[selectedProjIdx].coverImage = e.target.value
                              })
                            }
                            placeholder="或粘贴图片链接"
                            className={inputCls}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-dashed border-[#0A0C10]/18 bg-[#F8F9FB] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#0A0C10]">
                          详情画廊附图（{currentProject.galleryImages.length} 张）
                        </span>
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0A0C10]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#0A0C10] hover:border-[#0047FF] hover:text-[#0047FF]">
                          <Plus size={13} />
                          <span>批量添加作品图</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={async (e) => {
                              const files = Array.from(e.target.files || [])
                              for (const f of files) {
                                await handleImageFile(f, (url) =>
                                  updateData((d) => {
                                    d.projects[selectedProjIdx].galleryImages.push(url)
                                  })
                                )
                              }
                            }}
                          />
                        </label>
                      </div>
                      {currentProject.galleryImages.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {currentProject.galleryImages.map((img, gIdx) => (
                            <div
                              key={gIdx}
                              className="group relative h-16 w-24 overflow-hidden rounded-lg border border-[#0A0C10]/12 bg-white"
                            >
                              <img src={img} alt="" className="h-full w-full object-cover" />
                              <button
                                type="button"
                                onClick={() =>
                                  updateData((d) => {
                                    d.projects[selectedProjIdx].galleryImages.splice(gIdx, 1)
                                  })
                                }
                                className="absolute right-1 top-1 rounded-full bg-[#0A0C10]/80 p-1 text-white opacity-0 group-hover:opacity-100"
                              >
                                <X size={10} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>项目标题（中文）</label>
                        <input
                          className={inputCls}
                          value={currentProject.title.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].title.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Project Title (EN)</label>
                        <input
                          className={inputCls}
                          value={currentProject.title.en}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].title.en = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>时间周期</label>
                        <input
                          className={inputCls}
                          value={currentProject.year}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].year = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>分类（中文）</label>
                        <input
                          className={inputCls}
                          value={currentProject.category.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].category.zh = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>画廊摘要（中文）</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentProject.summary.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.projects[selectedProjIdx].summary.zh = e.target.value
                          })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>01 / 背景与痛点</label>
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={currentProject.challenge.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].challenge.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>02 / 架构与方案</label>
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={currentProject.approach.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.projects[selectedProjIdx].approach.zh = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>03 / 量化验证结果</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentProject.outcome.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.projects[selectedProjIdx].outcome.zh = e.target.value
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: 公开资料与指标 */}
              {tab === 'profile' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0A0C10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0A0C10]">
                      公开展示身份（不含任何私人手机号/微信）
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>主标题第一行（中文）</label>
                        <input
                          className={inputCls}
                          value={data.profile.heroHeadlineLine1.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.heroHeadlineLine1.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>主标题第二行（中文）</label>
                        <input
                          className={inputCls}
                          value={data.profile.heroHeadlineLine2.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.heroHeadlineLine2.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>首屏副文案（中文）</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={data.profile.heroSubtext.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.heroSubtext.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>滚动刷亮宣言（中文）</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={data.profile.manifesto.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.manifesto.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>LinkedIn 主页链接</label>
                        <input
                          className={inputCls}
                          value={data.profile.linkedin}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.linkedin = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>GitHub 主页链接</label>
                        <input
                          className={inputCls}
                          value={data.profile.github}
                          onChange={(e) =>
                            updateData((d) => {
                              d.profile.github = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0A0C10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0A0C10]">
                      核心战绩指标（4 项）
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {data.metrics.map((m, idx) => (
                        <div key={m.id} className="rounded-xl border border-[#0A0C10]/8 bg-[#F8F9FB] p-4">
                          <label className={labelCls}>数值 #{idx + 1}</label>
                          <input
                            className={inputCls}
                            value={m.value}
                            onChange={(e) =>
                              updateData((d) => {
                                d.metrics[idx].value = e.target.value
                              })
                            }
                          />
                          <label className={`${labelCls} mt-3`}>说明（中文）</label>
                          <input
                            className={inputCls}
                            value={m.label.zh}
                            onChange={(e) =>
                              updateData((d) => {
                                d.metrics[idx].label.zh = e.target.value
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 工作经历 */}
              {tab === 'experience' && currentExp && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <button
                      type="button"
                      onClick={addNewExperience}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0047FF] px-4 py-2.5 text-xs font-medium text-white hover:opacity-90"
                    >
                      <Plus size={15} />
                      <span>新增工作经历</span>
                    </button>
                    <div className="space-y-2">
                      {data.experiences.map((exp, idx) => (
                        <div
                          key={exp.id}
                          onClick={() => setSelectedExpIdx(idx)}
                          className={`cursor-pointer rounded-xl border p-3.5 ${
                            idx === selectedExpIdx
                              ? 'border-[#0047FF] bg-white ring-2 ring-[#0047FF]/12'
                              : 'border-[#0A0C10]/10 bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-semibold text-[#0A0C10]">
                              {exp.company.zh}
                            </span>
                            {data.experiences.length > 1 && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  updateData((d) => {
                                    d.experiences.splice(idx, 1)
                                  })
                                  setSelectedExpIdx(Math.max(0, idx - 1))
                                }}
                                className="text-red-600 hover:opacity-80"
                              >
                                <Trash size={13} />
                              </button>
                            )}
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-[#5A606E]">
                            {exp.period}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-[#0A0C10]/10 bg-white p-6 lg:col-span-8">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>公司 / 机构（中文）</label>
                        <input
                          className={inputCls}
                          value={currentExp.company.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].company.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>时间段</label>
                        <input
                          className={inputCls}
                          value={currentExp.period}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].period = e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>职位角色</label>
                        <input
                          className={inputCls}
                          value={currentExp.role.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].role.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>背景简述</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={currentExp.context.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].context.zh = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-medium text-[#2B313E]">核心业绩要点</label>
                        <button
                          type="button"
                          onClick={() =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].highlights.push({
                                zh: '新增一条核心成果描述',
                                en: 'New achievement item',
                              })
                            })
                          }
                          className="text-xs font-medium text-[#0047FF] hover:underline"
                        >
                          + 添加一条
                        </button>
                      </div>
                      <div className="space-y-2.5">
                        {currentExp.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex gap-2">
                            <textarea
                              rows={2}
                              className={inputCls}
                              value={hl.zh}
                              onChange={(e) =>
                                updateData((d) => {
                                  d.experiences[selectedExpIdx].highlights[hIdx].zh = e.target.value
                                })
                              }
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateData((d) => {
                                  d.experiences[selectedExpIdx].highlights.splice(hIdx, 1)
                                })
                              }
                              className="self-start rounded-lg border border-[#0A0C10]/10 p-2 text-red-600 hover:bg-red-50"
                            >
                              <Trash size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: 隐私保险箱与管理员密码 */}
              {tab === 'security' && (
                <div className="space-y-6">
                  {/* AES-256 加密面试保险箱 */}
                  <div className="rounded-2xl border border-[#0047FF]/20 bg-white p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#0A0C10]">
                          面试官 AES-256 加密资料保险箱
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5A606E]">
                          将微信号、手机号、私人邮箱与云端简历链接用「面试访问码」加密为密文。没有访问码，任何人都无法从网页或 JSON 源码中窥探你的私人信息。
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                          data.privateVault.enabled
                            ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                            : 'bg-[#F8F9FB] text-[#5A606E]'
                        }`}
                      >
                        {data.privateVault.enabled ? '已开启加密' : '未开启（完全隐藏）'}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>私人邮箱（加密）</label>
                        <input
                          className={inputCls}
                          placeholder="your@email.com"
                          value={vaultForm.email}
                          onChange={(e) => setVaultForm({ ...vaultForm, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>微信号（加密）</label>
                        <input
                          className={inputCls}
                          placeholder="微信 ID"
                          value={vaultForm.wechat}
                          onChange={(e) => setVaultForm({ ...vaultForm, wechat: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>手机号（加密）</label>
                        <input
                          className={inputCls}
                          placeholder="+86 ..."
                          value={vaultForm.phone}
                          onChange={(e) => setVaultForm({ ...vaultForm, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>中文简历私密链接（飞书/网盘等）</label>
                        <input
                          className={inputCls}
                          placeholder="https://..."
                          value={vaultForm.resumeCnUrl}
                          onChange={(e) => setVaultForm({ ...vaultForm, resumeCnUrl: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>英文简历私密链接（选填）</label>
                        <input
                          className={inputCls}
                          placeholder="https://..."
                          value={vaultForm.resumeEnUrl}
                          onChange={(e) => setVaultForm({ ...vaultForm, resumeEnUrl: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>设置面试官访问码（至少 4 位）</label>
                        <input
                          type="password"
                          className={inputCls}
                          placeholder="例如：yl2026offer"
                          value={vaultPasscode}
                          onChange={(e) => setVaultPasscode(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleEncryptVault}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0047FF] px-5 text-xs font-medium text-white hover:opacity-90"
                      >
                        <LockSimple size={15} />
                        <span>AES-256 加密封存</span>
                      </button>
                      {data.privateVault.enabled && (
                        <button
                          type="button"
                          onClick={handleDisableVault}
                          className="inline-flex h-10 items-center rounded-full border border-red-200 bg-red-50 px-4 text-xs font-medium text-red-700 hover:bg-red-100"
                        >
                          关闭并清空加密箱
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 修改管理员本地口令 */}
                  <div className="rounded-2xl border border-[#0A0C10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0A0C10]">
                      修改本地管理口令（SHA-256 哈希保存）
                    </h3>
                    <p className="mt-1 text-xs text-[#5A606E]">
                      推荐始终优先用 GitHub Token 登录；如使用本地管理口令，请修改为你独有的强密码。
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <input
                        type="password"
                        value={newAdminPass}
                        onChange={(e) => setNewAdminPass(e.target.value)}
                        placeholder="输入新管理口令（至少 6 位）"
                        className="w-full max-w-xs rounded-lg border border-[#0A0C10]/16 bg-white px-3 py-2 text-sm text-[#0A0C10] focus:border-[#0047FF] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSaveAdminPassword}
                        className="inline-flex h-10 items-center rounded-full bg-[#0A0C10] px-5 text-xs font-medium text-white hover:bg-[#0047FF]"
                      >
                        更新口令哈希
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: 同步发布与离线备份 */}
              {tab === 'publish' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0047FF]/20 bg-white p-6">
                    <h3 className="font-display text-base font-semibold text-[#0A0C10]">
                      一键同步推送至 GitHub 线上站点
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A606E]">
                      系统会自动把新上传的图片推送到{' '}
                      <code className="rounded bg-[#F8F9FB] px-1.5 py-0.5 font-mono text-[#0A0C10]">
                        gh-pages/uploads/
                      </code>
                      ，并更新{' '}
                      <code className="rounded bg-[#F8F9FB] px-1.5 py-0.5 font-mono text-[#0A0C10]">
                        gh-pages/data/portfolio.json
                      </code>
                      ，几秒后全网生效。
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>GitHub 用户名</label>
                        <input
                          className={inputCls}
                          value={ghConfig.owner}
                          onChange={(e) => setGhConfig({ ...ghConfig, owner: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>仓库名</label>
                        <input
                          className={inputCls}
                          value={ghConfig.repo}
                          onChange={(e) => setGhConfig({ ...ghConfig, repo: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>静态发布分支</label>
                        <input
                          className={inputCls}
                          value={ghConfig.branch}
                          onChange={(e) => setGhConfig({ ...ghConfig, branch: e.target.value })}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelCls}>GitHub Personal Access Token</label>
                        <input
                          type="password"
                          className={inputCls}
                          placeholder="github_pat_... 或 ghp_..."
                          value={ghConfig.token}
                          onChange={(e) => setGhConfig({ ...ghConfig, token: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={publishing}
                        onClick={handleGitHubPublish}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0047FF] px-6 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
                      >
                        <CloudArrowUp size={16} />
                        <span>{publishing ? '正在推送发布...' : '立即同步并全网发布'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0A0C10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0A0C10]">
                      本地备份与恢复（portfolio.json）
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => downloadPortfolioJson(data)}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A0C10] px-5 text-xs font-medium text-white hover:bg-[#0047FF]"
                      >
                        <DownloadSimple size={15} />
                        <span>导出 portfolio.json</span>
                      </button>

                      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#0A0C10]/16 bg-white px-5 text-xs font-medium text-[#0A0C10] hover:border-[#0A0C10]">
                        <FolderOpen size={15} />
                        <span>导入 JSON</span>
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={(e) => handleImportJson(e.target.files?.[0])}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          onResetDefault()
                          setStatusMsg({ type: 'ok', text: '已清除本地草稿并还原至线上版本' })
                        }}
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 text-xs font-medium text-red-700 hover:bg-red-100"
                      >
                        <ArrowCounterClockwise size={15} />
                        <span>还原线上版本</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
