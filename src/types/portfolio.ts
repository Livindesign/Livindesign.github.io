export type Lang = 'zh' | 'en'

export interface BilingualText {
  zh: string
  en: string
}

export interface MetricItem {
  id: string
  value: string
  label: BilingualText
  accent?: boolean
}

export interface ProjectHighlight {
  label: BilingualText
  value: string
}

export interface BlueprintStep {
  step: string
  title: BilingualText
  brief: BilingualText
  detail: BilingualText
  highlight?: boolean
}

export interface ProjectItem {
  id: string
  year: string
  category: BilingualText
  title: BilingualText
  subtitle: BilingualText
  role: BilingualText
  summary: BilingualText
  challenge: BilingualText
  approach: BilingualText
  outcome: BilingualText
  coverImage: string
  galleryImages: string[]
  metrics: ProjectHighlight[]
  tags: string[]
  blueprintTitle?: BilingualText
  blueprintSteps?: BlueprintStep[]
  externalLink?: string
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  period: string
  yearMark: string
  location: BilingualText
  company: BilingualText
  role: BilingualText
  context: BilingualText
  highlights: BilingualText[]
  badge?: BilingualText
  previewImage: string
}

export interface CapabilityCard {
  id: string
  indexLabel: string
  title: BilingualText
  description: BilingualText
  tools: string[]
  statValue?: string
  statLabel?: BilingualText
}

export interface EducationItem {
  id: string
  period: string
  school: BilingualText
  degree: BilingualText
  note?: BilingualText
}

export interface WalkthroughItem {
  id: string
  code: string
  title: BilingualText
  format: BilingualText
  description: BilingualText
}

/**
 * 加密存储的私密联系与简历包（AES-GCM 密文），仅输入面试官访问码后在客户端实时解密。
 * 未加密前绝不以明文存入公开 JSON 或仓库中。
 */
export interface EncryptedPrivateVault {
  enabled: boolean
  salt: string
  iv: string
  ciphertext: string
  hint?: BilingualText
}

export interface PrivateContactPayload {
  email: string
  phone: string
  wechat: string
  resumeCnUrl: string
  resumeEnUrl: string
  note: string
}

export interface ProfileData {
  name: BilingualText
  monogram: string
  roleTitle: BilingualText
  location: BilingualText
  availability: BilingualText
  heroHeadlineLine1: BilingualText
  heroHeadlineLine2: BilingualText
  heroSubtext: BilingualText
  heroImage: string
  manifesto: BilingualText
  bio: BilingualText
  linkedin: string
  github: string
  publicContactEmailHint?: string
}

export interface SecurityMeta {
  adminPasswordHash: string
}

export interface PortfolioData {
  version: number
  updatedAt: string
  profile: ProfileData
  security: SecurityMeta
  privateVault: EncryptedPrivateVault
  metrics: MetricItem[]
  projects: ProjectItem[]
  experiences: ExperienceItem[]
  capabilities: CapabilityCard[]
  education: EducationItem[]
  walkthroughs?: WalkthroughItem[]
}

export interface GitHubSyncConfig {
  owner: string
  repo: string
  branch: string
  token: string
}
