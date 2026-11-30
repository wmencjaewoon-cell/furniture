import { useEffect, useState } from 'react'
import type { SiteCopy } from '../content'
import type { Page } from '../types'
import { Arrow } from '../components/Arrow'
import { bedroomImage, detailImage, diningImage, heroImages, loungeImage } from '../siteData'

interface HomePageProps {
  copy: SiteCopy
  onNavigate: (page: Page) => void
}

export function HomePage({ copy, onNavigate }: HomePageProps) {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setSlide(current => (current + 1) % heroImages.length), 6000)
    return () => window.clearInterval(timer)
  }, [paused])

  const changeSlide = (next: number) => setSlide((next + heroImages.length) % heroImages.length)

  return (
    <>
      <section className="hero-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Portfolio highlights">
        {heroImages.map((image, index) => <div className={`hero-slide ${slide === index ? 'active' : ''}`} key={image} aria-hidden={slide !== index}><img src={image} alt={copy.projects[index]?.description || ''} /><div className="hero-overlay" /></div>)}
        <div className="hero-copy" key={slide}><p className="micro light">{copy.slides[slide].label}</p><h1>{copy.slides[slide].title}</h1><p className="hero-description">{copy.slides[slide].body}</p></div>
        <div className="slider-controls"><button onClick={() => changeSlide(slide - 1)} aria-label={copy.prev}><Arrow direction="left" /></button><div className="slider-dots">{heroImages.map((_, index) => <button key={index} className={slide === index ? 'active' : ''} onClick={() => changeSlide(index)} aria-label={`${index + 1}`}><i /></button>)}</div><button onClick={() => changeSlide(slide + 1)} aria-label={copy.next}><Arrow /></button></div>
        <div className="slide-caption"><span>0{slide + 1}</span><p>{copy.slides[slide].name}</p><span>0{heroImages.length}</span></div>
        <div className="hero-scroll" aria-hidden="true"><i /><span>SCROLL TO DISCOVER</span></div>
        <p className="hero-word" aria-hidden="true">WOOMYEONG</p>
      </section>

      <section className="home-manifesto pad" data-reveal>
        <p className="micro">{copy.homeManifesto.label}</p>
        <h2>{copy.homeManifesto.title}</h2>
        <p>{copy.homeManifesto.body}</p>
        <div aria-hidden="true"><span>01</span><i /><span>EST. 2026</span></div>
      </section>

      <section className="home-portfolio pad">
        <div className="section-heading" data-reveal><p className="micro">01 / {copy.homePortfolio.label}</p><div><h2>{copy.homePortfolio.title}</h2><p>{copy.homePortfolio.body}</p><button className="text-button" onClick={() => onNavigate('portfolio')}>{copy.viewAll}<Arrow direction="diagonal" /></button></div></div>
        <div className="preview-gallery" data-reveal>
          <figure><button className="preview-card" onClick={() => onNavigate('portfolio')} aria-label={`${copy.viewAll}: ${copy.projects[2].name}`}><div><img src={diningImage} alt={copy.projects[2].description} /></div><figcaption><span>01</span>{copy.projects[2].name}</figcaption></button></figure>
          <figure><button className="preview-card" onClick={() => onNavigate('portfolio')} aria-label={`${copy.viewAll}: ${copy.projects[1].name}`}><div><img src={loungeImage} alt={copy.projects[1].description} /></div><figcaption><span>02</span>{copy.projects[1].name}</figcaption></button></figure>
          <figure><button className="preview-card" onClick={() => onNavigate('portfolio')} aria-label={`${copy.viewAll}: ${copy.projects[3].name}`}><div><img src={bedroomImage} alt={copy.projects[3].description} /></div><figcaption><span>03</span>{copy.projects[3].name}</figcaption></button></figure>
        </div>
      </section>

      <section className="home-brand pad">
        <div className="brand-preview-image"><img src={detailImage} alt="Premium chair material detail" loading="lazy" /><span>OBJECT STUDY / 001</span></div>
        <div className="brand-preview-copy" data-reveal><p className="micro light">02 / {copy.homeBrand.label}</p><h2>{copy.homeBrand.title}</h2><p>{copy.homeBrand.body}</p><div>{copy.homeBrand.points.map((point, index) => <span key={point}>0{index + 1}&nbsp;&nbsp;{point}</span>)}</div><button className="text-button light-button" onClick={() => onNavigate('brand')}>{copy.brandDetail}<Arrow direction="diagonal" /></button></div>
      </section>

      <section className="contact-banner pad" data-reveal><p className="micro">03 / {copy.homeContact.label}</p><div><h2>{copy.homeContact.title}</h2><p>{copy.homeContact.body}</p><button className="circle-button" onClick={() => onNavigate('contact')} aria-label={copy.inquiry}><Arrow direction="diagonal" /></button></div></section>
    </>
  )
}
