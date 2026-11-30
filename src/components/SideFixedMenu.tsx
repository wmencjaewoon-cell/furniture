interface SideFixedMenuProps {
  hidden?: boolean
  onInquiry: () => void
}

// Replace these platform home URLs with the studio's account URLs when ready.
const INSTAGRAM_URL = 'https://www.instagram.com/'
const BLOG_URL = 'https://blog.naver.com/'

function InquiryIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h9l3 3V21H6z" /><path d="M15 3.5V7h3M9 11h6M9 15h6" /></svg>
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="solid" cx="17.5" cy="6.8" r="1" /></svg>
}

export function SideFixedMenu({ hidden = false, onInquiry }: SideFixedMenuProps) {
  return (
    <aside className={`side-fixed-menu ${hidden ? 'hidden' : ''}`} aria-label="빠른 메뉴">
      <button type="button" className="side-fixed-item estimate" onClick={onInquiry}>
        <InquiryIcon />
        <span>견적문의</span>
      </button>
      <a className="side-fixed-item" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="우명가구 인스타그램 새 창으로 열기">
        <InstagramIcon />
        <span>Instagram</span>
      </a>
      <a className="side-fixed-item" href={BLOG_URL} target="_blank" rel="noopener noreferrer" aria-label="우명가구 블로그 새 창으로 열기">
        <b aria-hidden="true">B</b>
        <span>Blog</span>
      </a>
    </aside>
  )
}
