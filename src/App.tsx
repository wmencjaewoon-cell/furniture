import { useEffect, useState } from 'react'
import { copy } from './content'
import type { Language, Page } from './types'
import { pageKeys } from './types'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { SideFixedMenu } from './components/SideFixedMenu'
import { HomePage } from './pages/HomePage'
import { PortfolioPage } from './pages/PortfolioPage'
import { BrandPage } from './pages/BrandPage'
import { ContactPage } from './pages/ContactPage'
import './App.css'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '')

function getRoutePath() {
  const pathname = window.location.pathname

  if (
    BASE_PATH &&
    (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`))
  ) {
    return pathname.slice(BASE_PATH.length)
  }

  return pathname
}

function createPageUrl(page: Page, projectNo?: string | null) {
  if (page === 'home') {
    return `${BASE_PATH}/`
  }

  if (page === 'portfolio' && projectNo) {
    return `${BASE_PATH}/portfolio/${projectNo}/`
  }

  return `${BASE_PATH}/${page}/`
}

function getInitialLanguage(): Language {
  try {
    return window.localStorage.getItem('woomyeong-language') === 'en' ? 'en' : 'ko'
  } catch {
    return 'ko'
  }
}

function getPageFromUrl(): Page {
  const path = getRoutePath()
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0] as Page | undefined

  if (path && pageKeys.includes(path)) return path

  const legacyPage = new URLSearchParams(
    window.location.search
  ).get('page') as Page | null

  return legacyPage && pageKeys.includes(legacyPage)
    ? legacyPage
    : 'home'
}

function getPortfolioProjectFromUrl() {
  const [page, projectNo] = getRoutePath()
    .replace(/^\/+|\/+$/g, '')
    .split('/')

  return page === 'portfolio' &&
    projectNo &&
    /^0[1-9]$/.test(projectNo)
    ? projectNo
    : null
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [page, setPage] = useState<Page>(getPageFromUrl)
  const [portfolioProject, setPortfolioProject] = useState<string | null>(getPortfolioProjectFromUrl)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const text = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    const projectName = portfolioProject ? text.projects.find(project => project.no === portfolioProject)?.name : null
    document.title = `${projectName ?? text.nav[page]} | WOOMYEONG FURNITURE`
    try {
      window.localStorage.setItem('woomyeong-language', language)
    } catch {
      // Embedded previews can block storage. The selected language still works in memory.
    }
  }, [language, page, portfolioProject, text.nav, text.projects])

  useEffect(() => {
    const expectedPath = createPageUrl(page, portfolioProject)
    if (window.location.pathname !== expectedPath || window.location.search) {
      try {
        window.history.replaceState({ page }, '', expectedPath)
      } catch {
        // Some embedded previews restrict history changes.
      }
    }
  }, [page, portfolioProject])

  useEffect(() => {
    const onPopState = () => {
      setPage(getPageFromUrl())
      setPortfolioProject(getPortfolioProjectFromUrl())
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let observer: IntersectionObserver | undefined
    const timer = window.setTimeout(() => {
      const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
      if (!('IntersectionObserver' in window)) {
        nodes.forEach(node => node.classList.add('visible'))
        return
      }
      observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: .1 })
      nodes.forEach(node => observer?.observe(node))
    }, 40)
    return () => {
      window.clearTimeout(timer)
      observer?.disconnect()
    }
  }, [page, language, portfolioProject])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navigate = (next: Page) => {
    const url = createPageUrl(next)
    try {
      window.history.pushState({ page: next }, '', url)
    } catch {
      // State navigation still works in previews that restrict history changes.
    }
    setPage(next)
    setPortfolioProject(null)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectPortfolioProject = (projectNo: string) => {
    try {
      window.history.pushState(
  { page: 'portfolio', projectNo },
  '',
  createPageUrl('portfolio', projectNo)
)
    } catch {
      // State navigation still works in previews that restrict history changes.
    }
    setPage('portfolio')
    setPortfolioProject(projectNo)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closePortfolioProject = () => {
    try {
      window.history.pushState(
  { page: 'portfolio' },
  '',
  createPageUrl('portfolio')
)
    } catch {
      // State navigation still works in previews that restrict history changes.
    }
    setPortfolioProject(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  let pageContent
  if (page === 'portfolio') pageContent = <PortfolioPage copy={text} language={language} selectedProject={portfolioProject} onSelectProject={selectPortfolioProject} onCloseProject={closePortfolioProject} />
  else if (page === 'brand') pageContent = <BrandPage copy={text} onNavigate={navigate} />
  else if (page === 'contact') pageContent = <ContactPage copy={text} />
  else pageContent = <HomePage copy={text} onNavigate={navigate} />

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header copy={text} language={language} page={page} menuOpen={menuOpen} scrolled={scrolled} onNavigate={navigate} onLanguageChange={setLanguage} onMenuToggle={() => setMenuOpen(open => !open)} />
      <main id="main" key={`${page}-${portfolioProject ?? 'index'}`}>{pageContent}</main>
      <Footer copy={text} onNavigate={navigate} />
      <SideFixedMenu hidden={menuOpen} onInquiry={() => navigate('contact')} />
    </div>
  )
}

export default App
