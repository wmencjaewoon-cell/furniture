import type { SiteCopy } from '../content'
import type { Page } from '../types'
import { Arrow } from '../components/Arrow'
import { PageHero } from '../components/PageHero'
import { detailImage } from '../siteData'

interface BrandPageProps {
  copy: SiteCopy
  onNavigate: (page: Page) => void
}

export function BrandPage({ copy, onNavigate }: BrandPageProps) {
  return (
    <>
      <PageHero image={detailImage} {...copy.brandHero} position="center" />
      <section className="brand-story pad">
        <div className="section-heading" data-reveal><p className="micro">01 / {copy.brandStory.label}</p><div><h2>{copy.brandStory.title}</h2><p>{copy.brandStory.body1}</p><p>{copy.brandStory.body2}</p></div></div>
        <div className="brand-monogram" data-reveal><span>W</span><p>FORM · MATERIAL · SPACE</p></div>
      </section>
      <section className="philosophy pad">
        <div className="section-heading dark-heading" data-reveal><p className="micro light">02 / {copy.philosophy.label}</p><div><h2>{copy.philosophy.title}</h2><p>{copy.philosophy.body}</p></div></div>
        <div className="value-list">{copy.values.map(value => <article key={value.no} data-reveal><span>{value.no}</span><div><small>{value.title}</small><h3>{value.name}</h3></div><p>{value.body}</p></article>)}</div>
      </section>
      <section className="technology"><div className="technology-image"><img src={detailImage} alt="Leather, walnut and brushed metal detail" /></div><div className="technology-copy pad" data-reveal><p className="micro light">03 / {copy.technology.label}</p><h2>{copy.technology.title}</h2><p>{copy.technology.body}</p></div></section>
      <section className="next-banner pad"><p className="micro">NEXT / INQUIRY</p><h2>{copy.homeContact.title}</h2><button className="text-button" onClick={() => onNavigate('contact')}>{copy.inquiry}<Arrow direction="diagonal" /></button></section>
    </>
  )
}
