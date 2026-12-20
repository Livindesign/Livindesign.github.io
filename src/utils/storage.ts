import { defaultPortfolio } from '../data/defaultPortfolio'
import type { PortfolioData } from '../types/portfolio'

const LOCAL_STORAGE_KEY = 'yangli_portfolio_data_v2'

export function loadLocalDraft(): PortfolioData | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PortfolioData
    if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function saveLocalDraft(data: PortfolioData): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data))
  } catch (err) {
    console.warn('本地缓存空间不足，建议导出 JSON 或同步至 GitHub 仓库：', err)
  }
}

export function clearLocalDraft(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEY)
}

export async function fetchPublishedPortfolio(): Promise<PortfolioData> {
  try {
    const res = await fetch(`./data/portfolio.json?t=${Date.now()}`, {
      cache: 'no-store',
    })
    if (res.ok) {
      const json = (await res.json()) as PortfolioData
      if (json && json.profile && Array.isArray(json.projects)) {
        return json
      }
    }
  } catch {
    // 本地开发或离线回退至内置数据
  }
  return defaultPortfolio
}

export function downloadPortfolioJson(data: PortfolioData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `portfolio-${data.updatedAt || 'backup'}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
