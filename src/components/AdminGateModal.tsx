import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Key, LockKey, ShieldCheck, WarningCircle, X } from '@phosphor-icons/react'
import {
  DEFAULT_ADMIN_HASH,
  setAdminUnlocked,
  sha256Hex,
  verifyGitHubWriteAccess,
} from '../utils/security'
import { loadGitHubConfig, saveGitHubConfig } from '../utils/githubSync'

interface AdminGateModalProps {
  open: boolean
  expectedPasswordHash: string
  onSuccess: () => void
  onClose: () => void
}

/**
 * 隐秘管理员身份认证锁：
 * 1. GitHub PAT 服务端鉴权（实时校验是否拥有本仓库 push 权限，最安全）
 * 2. 管理口令 SHA-256 哈希校验（不存明文）
 */
export function AdminGateModal({
  open,
  expectedPasswordHash,
  onSuccess,
  onClose,
}: AdminGateModalProps) {
  const [mode, setMode] = useState<'github' | 'passcode'>('github')
  const [token, setToken] = useState(() => loadGitHubConfig().token)
  const [passcode, setPasscode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'github') {
        const cfg = loadGitHubConfig()
        const check = await verifyGitHubWriteAccess(cfg.owner, cfg.repo, token)
        if (!check.ok) {
          setError(check.reason || 'GitHub 仓库写权限验证未通过')
          return
        }
        saveGitHubConfig({ ...cfg, token: token.trim() })
        setAdminUnlocked(true)
        onSuccess()
      } else {
        const hash = await sha256Hex(passcode.trim())
        const target = expectedPasswordHash || DEFAULT_ADMIN_HASH
        if (hash !== target) {
          setError('管理口令不正确，拒绝进入')
          return
        }
        setAdminUnlocked(true)
        onSuccess()
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Authentication"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0C10]/55 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#0A0C10]/12 bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0C10] text-white">
                  <LockKey size={18} weight="regular" />
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0A0C10]">
                    站点所有者身份认证
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5A606E]">
                    仅仓库所有者可通过鉴权后编辑与发布作品
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="关闭认证弹窗"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0C10]/10 text-[#5A606E] hover:bg-[#F8F9FB] hover:text-[#0A0C10]"
              >
                <X size={15} />
              </button>
            </div>

            {/* 切换认证方式 */}
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F8F9FB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('github')
                  setError('')
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
                  mode === 'github'
                    ? 'bg-white text-[#0A0C10] shadow-xs'
                    : 'text-[#5A606E] hover:text-[#0A0C10]'
                }`}
              >
                <ShieldCheck size={14} />
                <span>GitHub Token 验证</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('passcode')
                  setError('')
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
                  mode === 'passcode'
                    ? 'bg-white text-[#0A0C10] shadow-xs'
                    : 'text-[#5A606E] hover:text-[#0A0C10]'
                }`}
              >
                <Key size={14} />
                <span>管理口令登录</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {mode === 'github' ? (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#2B313E]">
                    GitHub Personal Access Token（校验仓库写入权限）
                  </label>
                  <input
                    type="password"
                    autoFocus
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="github_pat_... 或 ghp_..."
                    className="w-full rounded-lg border border-[#0A0C10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0A0C10] focus:border-[#0047FF] focus:outline-none focus:ring-2 focus:ring-[#0047FF]/15"
                  />
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#5A606E]">
                    由 GitHub API 实时校验你对本仓库的 push 权限，Token 仅存本机浏览器。
                  </p>
                </div>
              ) : (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#2B313E]">
                    本地管理口令
                  </label>
                  <input
                    type="password"
                    autoFocus
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="输入管理口令解锁后台"
                    className="w-full rounded-lg border border-[#0A0C10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0A0C10] focus:border-[#0047FF] focus:outline-none focus:ring-2 focus:ring-[#0047FF]/15"
                  />
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#5A606E]">
                    采用 SHA-256 哈希比对，登录后可在安全设置中随时修改个人口令。
                  </p>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                  <WarningCircle size={15} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center rounded-full bg-[#0A0C10] text-sm font-medium text-white transition-colors hover:bg-[#0047FF] disabled:opacity-50"
              >
                {loading ? '正在验证身份...' : '验证并进入 Studio'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
