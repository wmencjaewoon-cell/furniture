import { useState } from 'react'
import type { FormEvent } from 'react'
import type { SiteCopy } from '../content'
import { Arrow } from '../components/Arrow'
import { archiveConsole, archiveMedia } from '../siteData'

type ContactIconName = 'phone' | 'email' | 'chat' | 'location' | 'time'

function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === 'phone') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.8 9 8.2 7.6 9.8a13.8 13.8 0 0 0 6.6 6.6l1.6-1.4 4.4 2.4-.7 3a2 2 0 0 1-2 1.5C9 21.1 2.9 15 2.1 6.5a2 2 0 0 1 1.5-2l3-.7Z" /></svg>
  if (name === 'email') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg>
  if (name === 'chat') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8 8 0 0 1-9 7.9L6 21l1.4-4A8 8 0 1 1 20.5 11.5Z" /><path d="M8.7 11.8h.1m3.2 0h.1m3.2 0h.1" /></svg>
  if (name === 'location') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5.2-8 11-8 11s-8-5.8-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
}

export function ContactPage({ copy }: { copy: SiteCopy }) {
  const [sent, setSent] = useState(false)
  const [message, setMessage] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true) }

  return (
    <section className="contact-page">
      <header className="contact-hero">
        <img src={archiveMedia} alt="우명가구의 브라운 톤 리빙 공간" />
        <div className="contact-hero-shade" />
        <div className="contact-hero-copy"><p className="micro light">{copy.contactHero.label}</p><h1>{copy.contactHero.title}</h1><p>{copy.contactHero.body}</p></div>
      </header>

      <section className="contact-guide pad">
        <div className="contact-section-heading" data-reveal><div><p className="micro">{copy.contactGuide.label}</p><h2>{copy.contactGuide.title}</h2></div><p>{copy.contactGuide.body}</p></div>
        <div className="contact-card-grid">
          {copy.contactCards.map(card => <article className="contact-card" key={card.label} data-reveal><span className="contact-icon"><ContactIcon name={card.icon} /></span><small>{card.label}</small><strong>{card.value}</strong><p>{card.note}</p></article>)}
        </div>
      </section>

      <section className="contact-inquiry pad">
        <div className="contact-inquiry-layout">
          <aside className="inquiry-panel" data-reveal><p className="micro light">{copy.contactInquiry.label}</p><h2>{copy.contactInquiry.title}</h2><p>{copy.contactInquiry.body}</p><div className="inquiry-details"><div><ContactIcon name="phone" /><span><small>PHONE</small><strong>{copy.contactInquiry.phone}</strong></span></div><div><ContactIcon name="email" /><span><small>EMAIL</small><strong>{copy.contactInquiry.email}</strong></span></div><div><ContactIcon name="time" /><span><small>HOURS</small><strong>{copy.contactInquiry.hours}</strong></span></div></div></aside>
          <div className="contact-form-card" data-reveal><form onSubmit={submit}>
            <label><span>{copy.form.name} *</span><input name="name" required autoComplete="name" /></label>
            <label><span>{copy.form.email} *</span><input name="email" type="email" required autoComplete="email" /></label>
            <label><span>{copy.form.phone}</span><input name="phone" type="tel" autoComplete="tel" /></label>
            <label><span>{copy.form.type} *</span><select name="type" defaultValue="" required>{copy.form.types.map((type, index) => <option key={type} value={index ? type : ''} disabled={!index}>{type}</option>)}</select></label>
            <label><span>{copy.form.space}</span><select name="space" defaultValue="">{copy.form.spaceTypes.map((type, index) => <option key={type} value={index ? type : ''}>{type}</option>)}</select></label>
            <label><span>{copy.form.budget}</span><select name="budget" defaultValue="">{copy.form.budgets.map((budget, index) => <option key={budget} value={index ? budget : ''}>{budget}</option>)}</select></label>
            <label className="wide message-field"><span>{copy.form.message} * <i>{message.length} / 500</i></span><textarea name="message" rows={6} required maxLength={500} value={message} onChange={event => setMessage(event.target.value)} placeholder={copy.form.messagePlaceholder} /></label>
            <label className="privacy-field"><input name="privacy" type="checkbox" required /><span>{copy.form.privacy}</span></label>
            <p className="form-note" role="status">{sent ? copy.form.sent : copy.form.demo}</p>
            <button className="send-button" type="submit"><span>{copy.form.send}</span><Arrow /></button>
          </form></div>
        </div>
      </section>

      <section className="contact-showroom">
        <img src={archiveConsole} alt="우명가구 쇼룸 공간" loading="lazy" />
        <div className="contact-showroom-shade" />
        <div data-reveal><p className="micro light">{copy.contactVisit.label}</p><h2>{copy.contactVisit.title}</h2><p>{copy.contactVisit.body}</p><span>SEOUL · BY APPOINTMENT</span></div>
      </section>
    </section>
  )
}
