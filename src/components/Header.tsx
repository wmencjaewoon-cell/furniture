import type { SiteCopy } from '../content'
import type { Language, Page } from '../types'
import { pageKeys } from '../types'
import { Arrow } from './Arrow'

interface HeaderProps {
  copy: SiteCopy
  language: Language
  page: Page
  menuOpen: boolean
  scrolled: boolean
  onNavigate: (page: Page) => void
  onLanguageChange: (language: Language) => void
  onMenuToggle: () => void
}

export function Header({ copy, language, page, menuOpen, scrolled, onNavigate, onLanguageChange, onMenuToggle }: HeaderProps) {
  return (
    <>
      <header className={`header ${scrolled || menuOpen ? 'solid' : ''} ${page === 'portfolio' ? 'portfolio-header' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <button className="wordmark wordmark-button" onClick={() => onNavigate('home')} aria-label="우명가구 홈"><strong>우명가구</strong><span>WOOMYEONG FURNITURE</span></button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {pageKeys.map((key, index) => <button key={key} className={page === key ? 'active' : ''} onClick={() => onNavigate(key)}><span>0{index + 1}</span>{copy.nav[key]}</button>)}
        </nav>
        <div className="header-tools">
          <div className="language" aria-label="Language">
            <button className={language === 'ko' ? 'active' : ''} onClick={() => onLanguageChange('ko')} aria-pressed={language === 'ko'}>KR</button><i /><button className={language === 'en' ? 'active' : ''} onClick={() => onLanguageChange('en')} aria-pressed={language === 'en'}>EN</button>
          </div>
          <button className="menu-toggle" onClick={onMenuToggle} aria-expanded={menuOpen} aria-controls="mobile-menu">{menuOpen ? copy.close : copy.menu}<span><i /><i /></span></button>
        </div>
      </header>
      <aside className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
        <nav>{pageKeys.map((key, index) => <button key={key} onClick={() => onNavigate(key)}><small>0{index + 1}</small><span>{copy.nav[key]}</span><Arrow /></button>)}</nav>
        <div><p>WOOMYEONG FURNITURE</p><p>BUSAN · KOREA</p></div>
      </aside>
    </>
  )
}
