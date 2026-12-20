import { useCallback, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { defaultPortfolio } from './data/defaultPortfolio'
import type { Lang, PortfolioData, ProjectItem } from './types/portfolio'
import {
  clearLocalDraft,
  fetchPublishedPortfolio,
  loadLocalDraft,
  saveLocalDraft,
} from './utils/storage'
import { isAdminUnlocked, setAdminUnlocked } from './utils/security'
import { PreloaderCurtain } from './components/PreloaderCurtain'
import { PrecisionCursor } from './components/PrecisionCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CinemaManifesto } from './components/CinemaManifesto'
import { HorizontalWorksCinema } from './components/HorizontalWorksCinema'
import { ExperienceSpotlight } from './components/ExperienceSpotlight'
import { CapabilityAccordion } from './components/CapabilityAccordion'
import { SecureFooter } from './components/SecureFooter'
import { ProjectDrawer } from './components/ProjectDrawer'
import { AdminGateModal } from './components/AdminGateModal'
import { StudioDrawer } from './components/StudioDrawer'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [stageReady, setStageReady] = useState(false)
  const [data, setData] = useState<PortfolioData>(() => loadLocalDraft() || defaultPortfolio)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [gateOpen, setGateOpen] = useState(false)
  const [studioOpen, setStudioOpen] = useState(false)

  // 无本地草稿时拉取线上 data/portfolio.json
  useEffect(() => {
    if (loadLocalDraft()) return
    fetchPublishedPortfolio().then((remote) => {
      setData(remote)
    })
  }, [])

  // 数据或语言变化时刷新 ScrollTrigger 几何位置，保持原生 120Hz 硬件级丝滑滚动
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(id)
  }, [lang, data.projects.length, data.experiences.length])

  const triggerAdminEntry = useCallback(() => {
    if (isAdminUnlocked()) {
      setStudioOpen(true)
    } else {
      setGateOpen(true)
    }
  }, [])

  // 隐蔽管理员触发：URL #studio 或快捷键 Ctrl+Shift+L
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#studio') {
        triggerAdminEntry()
        window.history.replaceState(null, '', window.location.pathname)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault()
        triggerAdminEntry()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', checkHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [triggerAdminEntry])

  const handleDataChange = (next: PortfolioData) => {
    setData(next)
    saveLocalDraft(next)
  }

  const handleResetDefault = () => {
    clearLocalDraft()
    fetchPublishedPortfolio().then((remote) => setData(remote))
  }

  const handleLogout = () => {
    setAdminUnlocked(false)
    setStudioOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0A0C10]">
      <PreloaderCurtain onDone={() => setStageReady(true)} />
      <PrecisionCursor />

      <Navbar
        profile={data.profile}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onSecretTrigger={triggerAdminEntry}
      />

      <main className="w-full max-w-full overflow-x-clip">
        <Hero profile={data.profile} lang={lang} ready={stageReady} />
        <CinemaManifesto profile={data.profile} metrics={data.metrics} lang={lang} />
        <HorizontalWorksCinema
          projects={data.projects}
          lang={lang}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <ExperienceSpotlight experiences={data.experiences} lang={lang} />
        <CapabilityAccordion capabilities={data.capabilities} lang={lang} />
        <SecureFooter
          profile={data.profile}
          education={data.education}
          walkthroughs={data.walkthroughs}
          privateVault={data.privateVault}
          lang={lang}
          updatedAt={data.updatedAt}
        />
      </main>

      <ProjectDrawer
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <AdminGateModal
        open={gateOpen}
        expectedPasswordHash={data.security?.adminPasswordHash || ''}
        onSuccess={() => {
          setGateOpen(false)
          setStudioOpen(true)
        }}
        onClose={() => setGateOpen(false)}
      />

      <StudioDrawer
        open={studioOpen}
        data={data}
        onChange={handleDataChange}
        onResetDefault={handleResetDefault}
        onLogout={handleLogout}
        onClose={() => setStudioOpen(false)}
      />
    </div>
  )
}

export default App
