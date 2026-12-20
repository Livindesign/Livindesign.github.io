import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  GraduationCap,
  LockSimple,
  ShieldCheck,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import type {
  EducationItem,
  EncryptedPrivateVault,
  Lang,
  PrivateContactPayload,
  ProfileData,
  WalkthroughItem,
} from '../types/portfolio'
import { decryptPrivateVault } from '../utils/security'
import { MagneticButton } from './MagneticButton'

interface SecureFooterProps {
  profile: ProfileData
  education: EducationItem[]
  walkthroughs?: WalkthroughItem[]
  privateVault: EncryptedPrivateVault
  lang: Lang
  updatedAt: string
}

/**
 * 隐私优先的高定联系收尾：
 * - 公开界面绝不暴露微信号、手机号、个人邮箱明文或公开直链简历 PDF；
 * - 仅展示公开职业主页（LinkedIn / GitHub），并提供 AES-GCM 加密的「面试码资料保险箱」。
 */
export function SecureFooter({
  profile,
  education,
  walkthroughs = [],
  privateVault,
  lang,
  updatedAt,
}: SecureFooterProps) {
  const [vaultOpen, setVaultOpen] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [vaultError, setVaultError] = useState('')
  const [decrypted, setDecrypted] = useState<PrivateContactPayload | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleDecrypt = async (e: React.FormEvent) => {
    e.preventDefault()
    setVaultError('')
    setUnlocking(true)
    try {
      const data = await decryptPrivateVault(privateVault, passcode)
      setDecrypted(data)
    } catch {
      setVaultError(
        lang === 'zh'
          ? '面试访问码无效或已失效，请向李洋确认最新口令'
          : 'Invalid passcode. Please verify with Yang Li.'
      )
    } finally {
      setUnlocking(false)
    }
  }

  const copyText = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // 忽略剪贴板异常
    }
  }

  return (
    <footer
      id="contact"
      className="relative border-t border-[#0A0C10]/10 bg-white pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* 面试现场 1:1 可演示素材清单（零机密裸奔 + 高约面转化钩子） */}
        {walkthroughs.length > 0 && (
          <div className="mb-20 border-b border-[#0A0C10]/10 pb-16">
            <div className="mb-8 max-w-2xl">
              <div className="font-mono text-xs text-[#0047FF]">
                {lang === 'zh' ? 'LIVE INTERVIEW WALKTHROUGH' : 'LIVE INTERVIEW WALKTHROUGH'}
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A0C10] sm:text-3xl">
                {lang === 'zh' ? '面试现场 1:1 可演示素材清单' : 'Available for Live Interview Walkthrough'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A606E]">
                {lang === 'zh'
                  ? '因尊重企业合规与保密协议，内部系统界面与完整原型不在公网裸放；面试交流时可现场屏享以下 4 份脱敏实录。'
                  : 'To respect enterprise confidentiality, internal screens are omitted publicly and shared live during interviews.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {walkthroughs.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#0A0C10]/10 bg-[#F8F9FB] p-5 transition-colors hover:border-[#0047FF]/35 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#0047FF]">{item.code}</span>
                      <span className="rounded-md bg-white px-2 py-0.5 text-[#5A606E] ring-1 ring-[#0A0C10]/8">
                        {lang === 'zh' ? item.format.zh : item.format.en}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-[#0A0C10]">
                      {lang === 'zh' ? item.title.zh : item.title.en}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5A606E]">
                    {lang === 'zh' ? item.description.zh : item.description.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 教育背景条 */}
        <div className="mb-20 grid grid-cols-1 gap-8 border-b border-[#0A0C10]/10 pb-14 lg:grid-cols-12">
          <div className="flex items-center gap-2.5 lg:col-span-4 lg:items-start">
            <GraduationCap size={20} weight="regular" className="text-[#0047FF]" />
            <h2 className="font-display text-lg font-semibold text-[#0A0C10]">
              {lang === 'zh' ? '教育背景' : 'Education'}
            </h2>
          </div>

          <div className="divide-y divide-[#0A0C10]/8 lg:col-span-8">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-base font-semibold text-[#0A0C10]">
                      {lang === 'zh' ? edu.school.zh : edu.school.en}
                    </span>
                    {edu.note && (
                      <span className="inline-block rounded-md bg-[#0047FF]/8 px-2 py-0.5 font-mono text-[11px] font-medium text-[#0047FF]">
                        {lang === 'zh' ? edu.note.zh : edu.note.en}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-sm text-[#5A606E]">
                    {lang === 'zh' ? edu.degree.zh : edu.degree.en}
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono text-xs text-[#5A606E] tabular-nums sm:pt-1">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 超大高对比度联系邀约 */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className="font-display font-semibold tracking-[-0.042em] text-[#0A0C10]"
              style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.8rem)', lineHeight: 1.03 }}
            >
              {lang === 'zh'
                ? '一起定义下一代 AI 创作体验。'
                : 'Let’s shape the next AI studio.'}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-[#5A606E]">
              {lang === 'zh'
                ? '为保护个人隐私，手机号、微信与完整版简历仅对已约定的招聘方/面试官定向开放。欢迎先通过 LinkedIn 建立联系，或凭面试访问码解锁加密资料包。'
                : 'Direct phone, WeChat, and full resume PDFs are privacy-protected and shared exclusively with verified hiring teams. Connect via LinkedIn or unlock with an interview passcode.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
            <MagneticButton
              onClick={() => {
                setVaultOpen(true)
                setVaultError('')
              }}
              className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0A0C10] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0047FF]"
            >
              <LockSimple size={16} weight="regular" />
              <span>
                {lang === 'zh' ? '面试码解锁简历与直联' : 'Unlock Resume & Contact'}
              </span>
            </MagneticButton>

            <MagneticButton
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-[#0A0C10]/16 bg-white px-6 text-sm font-medium text-[#0A0C10] transition-colors hover:border-[#0A0C10]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </MagneticButton>
          </div>
        </div>

        {/* 公开职业链接条（零私密信息泄露） */}
        <div className="mt-14 grid grid-cols-1 gap-4 rounded-2xl border border-[#0A0C10]/10 bg-[#F8F9FB] p-5 sm:grid-cols-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl bg-white px-4 py-4 transition-colors hover:ring-1 hover:ring-[#0047FF]/35"
          >
            <div>
              <div className="font-mono text-[11px] text-[#5A606E]">Professional Network</div>
              <div className="mt-0.5 font-display text-sm font-semibold text-[#0A0C10]">
                LinkedIn · Yang Li
              </div>
            </div>
            <ArrowUpRight size={16} className="text-[#5A606E]" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl bg-white px-4 py-4 transition-colors hover:ring-1 hover:ring-[#0047FF]/35"
          >
            <div>
              <div className="font-mono text-[11px] text-[#5A606E]">Open Source &amp; Code</div>
              <div className="mt-0.5 font-mono text-sm font-medium text-[#0A0C10]">
                GitHub · @Livindesign
              </div>
            </div>
            <ArrowUpRight size={16} className="text-[#5A606E]" />
          </a>

          <button
            type="button"
            onClick={() => setVaultOpen(true)}
            className="flex items-center justify-between rounded-xl bg-white px-4 py-4 text-left transition-colors hover:ring-1 hover:ring-[#0047FF]/35"
          >
            <div>
              <div className="font-mono text-[11px] text-[#0047FF]">Encrypted Vault</div>
              <div className="mt-0.5 text-sm font-medium text-[#0A0C10]">
                {lang === 'zh' ? '完整版简历 & 私密直联' : 'Private Resume & Direct Info'}
              </div>
            </div>
            <ShieldCheck size={17} className="text-[#0047FF]" />
          </button>
        </div>

        {/* 极净版权行（不放任何后台管理按钮） */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0C10]/8 pt-6 font-mono text-xs text-[#5A606E]">
          <span>
            © {new Date().getFullYear()} {profile.name.en} · Hangzhou / UTC+8
          </span>
          <span>Archive Rev. {updatedAt}</span>
        </div>
      </div>

      {/* 面试官加密资料保险箱弹窗 */}
      <AnimatePresence>
        {vaultOpen && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Private Recruiter Vault"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setVaultOpen(false)}
              className="absolute inset-0 bg-[#0A0C10]/50 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#0A0C10]/12 bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0047FF]/10 text-[#0047FF]">
                    <ShieldCheck size={20} weight="regular" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0A0C10]">
                      {lang === 'zh' ? '面试官专属加密资料包' : 'Recruiter Encrypted Vault'}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5A606E]">
                      {lang === 'zh'
                        ? '端到端 AES-256 加密保护个人隐私'
                        : 'End-to-end AES-256 privacy protection'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setVaultOpen(false)}
                  aria-label="关闭弹窗"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0C10]/10 text-[#5A606E] hover:bg-[#F8F9FB]"
                >
                  <X size={15} />
                </button>
              </div>

              {!privateVault.enabled ? (
                <div className="mt-6 space-y-4 rounded-xl bg-[#F8F9FB] p-5 text-sm leading-relaxed text-[#5A606E]">
                  <p>
                    {lang === 'zh'
                      ? '当前站点处于严格隐私保护模式，未公开直连微信号、手机号或免验证 PDF 简历。'
                      : 'Strict privacy mode is active. Direct phone, WeChat, and resume downloads are not publicly exposed.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '欢迎通过 LinkedIn 私信预约沟通，李洋将第一时间定向发送最新中英文简历与脱敏作品演示。'
                      : 'Please connect via LinkedIn to receive the latest resume and a private interactive portfolio walkthrough.'}
                  </p>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A0C10] px-5 text-xs font-medium text-white hover:bg-[#0047FF]"
                  >
                    <span>{lang === 'zh' ? '前往 LinkedIn 联系' : 'Connect on LinkedIn'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              ) : decrypted ? (
                <div className="mt-6 space-y-3">
                  {decrypted.email && (
                    <div className="flex items-center justify-between rounded-xl border border-[#0A0C10]/10 bg-[#F8F9FB] px-4 py-3">
                      <div>
                        <div className="font-mono text-[11px] text-[#5A606E]">Email</div>
                        <div className="font-mono text-sm font-medium text-[#0A0C10]">
                          {decrypted.email}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(decrypted.email, 'email')}
                        className="rounded-lg p-1.5 text-[#5A606E] hover:bg-white hover:text-[#0047FF]"
                      >
                        {copiedKey === 'email' ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  )}

                  {decrypted.wechat && (
                    <div className="flex items-center justify-between rounded-xl border border-[#0A0C10]/10 bg-[#F8F9FB] px-4 py-3">
                      <div>
                        <div className="font-mono text-[11px] text-[#5A606E]">WeChat</div>
                        <div className="font-mono text-sm font-medium text-[#0A0C10]">
                          {decrypted.wechat}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(decrypted.wechat, 'wechat')}
                        className="rounded-lg p-1.5 text-[#5A606E] hover:bg-white hover:text-[#0047FF]"
                      >
                        {copiedKey === 'wechat' ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  )}

                  {decrypted.phone && (
                    <div className="flex items-center justify-between rounded-xl border border-[#0A0C10]/10 bg-[#F8F9FB] px-4 py-3">
                      <div>
                        <div className="font-mono text-[11px] text-[#5A606E]">Phone</div>
                        <div className="font-mono text-sm font-medium text-[#0A0C10]">
                          {decrypted.phone}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(decrypted.phone, 'phone')}
                        className="rounded-lg p-1.5 text-[#5A606E] hover:bg-white hover:text-[#0047FF]"
                      >
                        {copiedKey === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  )}

                  {(decrypted.resumeCnUrl || decrypted.resumeEnUrl) && (
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {decrypted.resumeCnUrl && (
                        <a
                          href={decrypted.resumeCnUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0A0C10] px-4 text-xs font-medium text-white hover:bg-[#0047FF]"
                        >
                          <DownloadSimple size={14} />
                          <span>中文简历</span>
                        </a>
                      )}
                      {decrypted.resumeEnUrl && (
                        <a
                          href={decrypted.resumeEnUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#0A0C10]/16 bg-white px-4 text-xs font-medium text-[#0A0C10] hover:border-[#0A0C10]"
                        >
                          <DownloadSimple size={14} />
                          <span>English Resume</span>
                        </a>
                      )}
                    </div>
                  )}

                  {decrypted.note && (
                    <p className="pt-2 text-xs leading-relaxed text-[#5A606E]">{decrypted.note}</p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleDecrypt} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#2B313E]">
                      {lang === 'zh' ? '输入面试邀请访问码' : 'Enter Interview Passcode'}
                    </label>
                    <input
                      type="password"
                      autoFocus
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder={lang === 'zh' ? '请输入李洋提供的访问码' : 'Passcode provided by Yang Li'}
                      className="w-full rounded-lg border border-[#0A0C10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0A0C10] focus:border-[#0047FF] focus:outline-none focus:ring-2 focus:ring-[#0047FF]/15"
                    />
                    {privateVault.hint && (
                      <p className="mt-1.5 text-[11px] text-[#5A606E]">
                        {lang === 'zh' ? privateVault.hint.zh : privateVault.hint.en}
                      </p>
                    )}
                  </div>

                  {vaultError && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                      <WarningCircle size={15} />
                      <span>{vaultError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={unlocking || !passcode.trim()}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0A0C10] text-sm font-medium text-white hover:bg-[#0047FF] disabled:opacity-50"
                  >
                    {unlocking
                      ? lang === 'zh'
                        ? '正在解密...'
                        : 'Decrypting...'
                      : lang === 'zh'
                        ? '解密查看联系方式与简历'
                        : 'Unlock Private Info'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
