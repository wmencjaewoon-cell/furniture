interface PageHeroProps {
  image: string
  label: string
  title: string
  body: string
  position?: string
}

export function PageHero({ image, label, title, body, position }: PageHeroProps) {
  return (
    <section className="page-hero">
      <img src={image} alt="" style={{ objectPosition: position }} />
      <div className="page-hero-overlay" />
      <div><p className="micro light">{label}</p><h1>{title}</h1><p>{body}</p></div>
      <span>WOOMYEONG / 2026</span>
    </section>
  )
}
