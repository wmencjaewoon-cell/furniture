import type { SiteCopy } from '../content'
import type { Page } from '../types'
import { Arrow } from '../components/Arrow'
import { PageHero } from '../components/PageHero'
import { craftImage, detailImage, diningImage, hardwareImage, loungeImage, materialsImage } from '../siteData'

interface BrandPageProps {
  copy: SiteCopy
  onNavigate: (page: Page) => void
}

export function BrandPage({ copy, onNavigate }: BrandPageProps) {
  return (
    <>
      <PageHero image={loungeImage} {...copy.brandHero} position="center" />
      <section className="brand-story pad">
        <div className="brand-story-heading" data-reveal>
          <p className="micro">01 / {copy.brandStory.label}</p>
          <h2>{copy.brandStory.title}</h2>
          <p>{copy.brandStory.body1}</p>
        </div>
        <div className="brand-editorial">
          <figure className="brand-editorial-main" data-reveal><img src={diningImage} alt="Woomeyeong dining and kitchen collection" /><figcaption>SPACE STUDY / RESIDENTIAL 01</figcaption></figure>
          <div className="brand-editorial-note" data-reveal>
            <p>{copy.brandStory.body2}</p>
            <figure><img src={detailImage} alt="Leather, timber and metal material detail" /><figcaption>MATERIAL STUDY / DETAIL 01</figcaption></figure>
          </div>
        </div>
      </section>
      <section className="philosophy pad">
        <div className="section-heading dark-heading" data-reveal><p className="micro light">02 / {copy.philosophy.label}</p><div><h2>{copy.philosophy.title}</h2><p>{copy.philosophy.body}</p></div></div>
        <div className="value-list">{copy.values.map(value => <article key={value.no} data-reveal><span>{value.no}</span><div><small>{value.title}</small><h3>{value.name}</h3></div><p>{value.body}</p></article>)}</div>
      </section>
      <section className="technology"><div className="technology-image"><img src={craftImage} alt="Furniture crafted by hand in the workshop" /></div><div className="technology-copy pad" data-reveal><p className="micro light">03 / {copy.technology.label}</p><h2>{copy.technology.title}</h2><p>{copy.technology.body}</p><div className="craft-signature"><span>SELECTED MATERIAL</span><span>HAND-FINISHED DETAIL</span><span>ENDURING PROPORTION</span></div></div></section>
      <section className="craft-details pad">
        <div className="section-heading" data-reveal><p className="micro">04 / {copy.craftDetails.label}</p><div><h2>{copy.craftDetails.title}</h2><p>{copy.craftDetails.body}</p></div></div>
        <div className="craft-detail-grid">
          {copy.craftDetails.items.map((item, index) => (
            <article key={item.no} data-reveal>
              <figure><img src={index ? materialsImage : hardwareImage} alt={item.title} /><figcaption>{item.no} / {item.label}</figcaption></figure>
              <div><span>{item.no}</span><h3>{item.title}</h3><p>{item.body}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="next-banner pad"><p className="micro">NEXT / INQUIRY</p><h2>{copy.homeContact.title}</h2><button className="text-button" onClick={() => onNavigate('contact')}>{copy.inquiry}<Arrow direction="diagonal" /></button></section>
    </>
  )
}
