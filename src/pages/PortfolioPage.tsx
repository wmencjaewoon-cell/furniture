import { useEffect, useMemo, useState } from 'react'
import type { SiteCopy } from '../content'
import type { Language } from '../types'
import { Arrow } from '../components/Arrow'
import { archiveItems, heroImages, portfolioDetails } from '../siteData'

interface PortfolioPageProps {
  copy: SiteCopy
  language: Language
  selectedProject: string | null
  onSelectProject: (projectNo: string) => void
  onCloseProject: () => void
}

export function PortfolioPage({ copy, language, selectedProject, onSelectProject, onCloseProject }: PortfolioPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const portfolio = useMemo(() => {
    const mainProjects = copy.projects.map((project, index) => ({ ...project, image: heroImages[index] }))
    return [...mainProjects, ...archiveItems]
  }, [copy])

  const selectedIndex = portfolio.findIndex(project => project.no === selectedProject)
  const project = selectedIndex >= 0 ? portfolio[selectedIndex] : null
  const detail = portfolioDetails.find(item => item.no === selectedProject)
  const lightboxImages = project && detail ? [project.image, ...detail.gallery] : []

  useEffect(() => {
    if (lightboxIndex === null) return
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowLeft') setLightboxIndex(current => current === null ? null : (current - 1 + lightboxImages.length) % lightboxImages.length)
      if (event.key === 'ArrowRight') setLightboxIndex(current => current === null ? null : (current + 1) % lightboxImages.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, lightboxImages.length])

  if (project && detail) {
    const previous = portfolio[(selectedIndex - 1 + portfolio.length) % portfolio.length]
    const next = portfolio[(selectedIndex + 1) % portfolio.length]
    const labels = language === 'ko'
      ? { back: '포트폴리오 목록',
        period: '시공 기간',
        type: '공간 유형',
        philosophy: 'Design philosophy',
        team: 'Project Team',
        designer: 'Designer',
        assistant: 'Assistant',
        gallery: '프로젝트 갤러리', galleryText: '공간을 완성한 디테일과 장면들', previous: '이전 프로젝트', next: '다음 프로젝트' }
      : { back: 'Back to portfolio', period: 'Project period', type: 'Space type', philosophy: 'Design philosophy', team: 'Project team', designer: 'Designer', assistant: 'Assistant', gallery: 'Project gallery', galleryText: 'Details and scenes that complete the space', previous: 'Previous project', next: 'Next project' }

    return (
      <article className="portfolio-detail">
        <header className="project-title-wrap">
          <button className="project-back" onClick={onCloseProject}><span aria-hidden="true">←</span>{labels.back}</button>
          <div className="project-title" data-reveal>
            <span>{project.no} · {project.category}</span>
            <h1>{project.name}</h1>
          </div>
        </header>

        <figure className="project-hero" data-reveal>
          <button type="button" className="project-image-button" onClick={() => setLightboxIndex(0)} aria-label={`${project.name} ${language === 'ko' ? '대표사진 확대' : 'Enlarge cover image'}`}>
            <img src={project.image} alt={project.name} />
          </button>
          <figcaption>{project.no} / WOOMYEONG FURNITURE</figcaption>
        </figure>

        <section className="project-meta" data-reveal>
          <div><span>{labels.period}</span><p>{detail.date}</p></div>
          <div><span>{labels.type}</span><p>{detail.type}</p></div>
        </section>

        <section className="project-story" data-reveal>
          <div className="project-philosophy">
            <p className="micro">DESIGN PHILOSOPHY</p>
            {/* <h2>{labels.philosophy}</h2> */}
            <p>{detail.philosophy[language]}</p>
          </div>
          <div className="project-team">
            <p className="micro">PROJECT TEAM</p>

            {/* <h2>{labels.team}</h2> */}
            <dl>
              <div><dt>{labels.designer}</dt><dd>{detail.designer}</dd></div>
              <div><dt>{labels.assistant}</dt><dd>{detail.assistant}</dd></div>
            </dl>
          </div>
        </section>

        <section className="project-gallery">
          <div className="project-gallery-heading" data-reveal>
            <div><p className="micro">MORE SCENES</p></div>
            <p>{labels.galleryText}</p>
          </div>
          <div className="project-gallery-grid">
            {detail.gallery.map((image, index) => (
              <figure key={image} data-reveal>
                <button type="button" className="project-image-button" onClick={() => setLightboxIndex(index + 1)} aria-label={`${project.name} ${language === 'ko' ? '추가사진 확대' : 'Enlarge detail image'} ${index + 1}`}>
                  <img src={image} alt={`${project.name} ${language === 'ko' ? '추가 사진' : 'detail'} ${index + 1}`} loading={index > 1 ? 'lazy' : 'eager'} />
                </button>
                <figcaption>{String(index + 1).padStart(2, '0')} / 04</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {lightboxIndex !== null && (
          <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label={language === 'ko' ? `${project.name} 사진 갤러리` : `${project.name} photo gallery`} onMouseDown={event => event.target === event.currentTarget && setLightboxIndex(null)}>
            <button type="button" className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label={language === 'ko' ? '사진 닫기' : 'Close image'} autoFocus><span /><span /></button>
            <button type="button" className="lightbox-arrow lightbox-prev" onClick={() => setLightboxIndex((lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length)} aria-label={language === 'ko' ? '이전 사진' : 'Previous image'}><Arrow direction="left" /></button>
            <div className="lightbox-stage">
              <img key={lightboxImages[lightboxIndex]} src={lightboxImages[lightboxIndex]} alt={`${project.name} ${language === 'ko' ? '확대 사진' : 'enlarged image'} ${lightboxIndex + 1}`} />
            </div>
            <button type="button" className="lightbox-arrow lightbox-next" onClick={() => setLightboxIndex((lightboxIndex + 1) % lightboxImages.length)} aria-label={language === 'ko' ? '다음 사진' : 'Next image'}><Arrow /></button>
            <div className="lightbox-meta" aria-live="polite"><span>{String(lightboxIndex + 1).padStart(2, '0')}</span><i /><span>{String(lightboxImages.length).padStart(2, '0')}</span></div>
          </div>
        )}

        <nav className="project-pagination" aria-label="Portfolio projects">
          <button onClick={() => onSelectProject(previous.no)}><span>{labels.previous}</span><strong>← {previous.name}</strong></button>
          <button onClick={() => onSelectProject(next.no)}><span>{labels.next}</span><strong>{next.name} →</strong></button>
        </nav>
      </article>
    )
  }

  return (
    <section className="portfolio-index">
      <div className="portfolio-index-heading"><div><h1>Portfolio</h1><p>{language === 'ko' ? '우명가구가 제안하는 공간과 가구의 장면들입니다.' : 'Spaces and furniture scenes proposed by Woomeyeong.'}</p></div><span>SELECTED WORKS · 2026</span></div>
      <div className="portfolio-tiles">
        {portfolio.map((project, index) => <button type="button" className="portfolio-tile" key={`${project.no}-${project.name}`} onClick={() => onSelectProject(project.no)} data-reveal aria-label={`${project.name} ${language === 'ko' ? '상세 보기' : 'View project'}`}><img src={project.image} alt={'description' in project ? project.description : project.name} loading={index > 3 ? 'lazy' : 'eager'} /><span className="portfolio-tile-overlay"><span>{project.no}</span><span><span>{project.category}</span><strong>{project.name}</strong></span><Arrow direction="diagonal" /></span></button>)}
      </div>
    </section>
  )
}
