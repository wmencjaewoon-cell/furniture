import { useMemo } from 'react'
import type { SiteCopy } from '../content'
import type { Language } from '../types'
import { Arrow } from '../components/Arrow'
import { archiveItems, heroImages } from '../siteData'

interface PortfolioPageProps {
  copy: SiteCopy
  language: Language
}

export function PortfolioPage({ copy, language }: PortfolioPageProps) {
  const portfolio = useMemo(() => {
    const mainProjects = copy.projects.map((project, index) => ({ ...project, image: heroImages[index] }))
    return [...mainProjects, ...archiveItems]
  }, [copy])

  return (
    <section className="portfolio-index">
      <div className="portfolio-index-heading"><div><h1>Portfolio</h1><p>{language === 'ko' ? '우명가구가 제안하는 공간과 가구의 장면들입니다.' : 'Spaces and furniture scenes proposed by Woomeyeong.'}</p></div><span>SELECTED WORKS · 2026</span></div>
      <div className="portfolio-tiles">
        {portfolio.map((project, index) => <article className="portfolio-tile" key={`${project.no}-${project.name}`} tabIndex={0} data-reveal><img src={project.image} alt={'description' in project ? project.description : project.name} loading={index > 3 ? 'lazy' : 'eager'} /><div className="portfolio-tile-overlay"><span>{project.no}</span><div><p>{project.category}</p><h2>{project.name}</h2></div><Arrow direction="diagonal" /></div></article>)}
      </div>
    </section>
  )
}
