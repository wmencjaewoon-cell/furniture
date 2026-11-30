import type { SiteCopy } from '../content'
import type { Page } from '../types'
import { pageKeys } from '../types'

interface FooterProps {
  copy: SiteCopy
  onNavigate: (page: Page) => void
}

export function Footer({ copy, onNavigate }: FooterProps) {
  return (
    <footer>
      <div className="footer-main">
        <button className="wordmark wordmark-button" onClick={() => onNavigate('home')}><strong>우명가구</strong><span>WOOMYEONG FURNITURE</span></button>
        <p>{copy.footer}</p>
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{copy.top}<span>↑</span></button>
      </div>
      <div className="footer-nav">{pageKeys.map(key => <button key={key} onClick={() => onNavigate(key)}>{copy.nav[key]}</button>)}</div>
      <div className="footer-meta"><span>© 2026 WOOMYEONG FURNITURE</span><span>BUSAN · KOREA</span></div>
    </footer>
  )
}
