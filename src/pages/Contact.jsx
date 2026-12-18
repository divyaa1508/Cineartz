import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Heading, Reveal, Tag } from '../components/ui'
import { callLink, contact, packages, services, social } from '../data/site'

// Only details that are filled in are shown.
const cards = [
  contact.email && { icon: Mail, title: 'Email us', text: contact.email, href: `mailto:${contact.email}` },
  contact.phone && { icon: Phone, title: 'Give us a call', text: contact.phone, href: callLink },
  contact.address && { icon: MapPin, title: 'Visit us', text: contact.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}` },
].filter(Boolean)

const messages = {
  invalid: 'Please check the highlighted fields.',
  sending: 'Sending…',
  sent: 'Thank you. Your message has been sent.',
  mail: 'Your email app should now be open with the message ready. Press send there to reach us.',
  error: `The message could not be sent.${contact.email ? ` Please email ${contact.email}.` : ' Please try again in a few minutes.'}`,
  offline: `This form is not connected to an inbox yet, so your message was not sent.${contact.phone ? ` Please call ${contact.phone}.` : ''}`,
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
const isPhone = (v) => /^\+?[\d\s()-]+$/.test(v.trim()) && /^\d{10,15}$/.test(v.replace(/\D/g, ''))

const rules = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
  reach: (v) => (isEmail(v) || isPhone(v) ? '' : 'Please enter a valid email address or phone number.'),
  service: (v) => (v ? '' : 'Please choose a package or service.'),
  message: (v) => (v.trim().length < 10 ? 'Please write at least 10 characters.' : ''),
}

function Field({ label, name, error, className, children }) {
  return (
    <div className={`field ${className ?? ''}`}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      {children({ id: `contact-${name}`, name, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `contact-${name}-error` : undefined })}
      {error && <p className="field-error" id={`contact-${name}-error`}>{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const chosen = packages.find((p) => p.slug === params.get('package'))
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})

  // Errors appear on submit and clear as soon as the field is corrected.
  const onInput = ({ target: { name, value } }) => {
    if (errors[name] && !rules[name](value)) setErrors({ ...errors, [name]: '' })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = Object.fromEntries(Object.entries(rules).map(([name, rule]) => [name, rule(data[name])]))
    setErrors(found)
    const firstError = Object.keys(found).find((name) => found[name])
    if (firstError) {
      setStatus('invalid')
      form.elements[firstError].focus()
      return
    }
    if (!contact.formEndpoint) {
      if (!contact.email) {
        setStatus('offline')
        return
      }
      const subject = data.subject || `Project enquiry: ${data.service}`
      const body = `Name: ${data.name}\nEmail or phone: ${data.reach}\nInterested in: ${data.service}\n\n${data.message}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, [isEmail(data.reach) ? 'email' : 'phone']: data.reach.trim() }),
      })
      if (!res.ok) throw new Error(res.statusText)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="hero contact">
      <Seo title="Contact" description="Contact CINEARTZ, social media and digital marketing agency in Bharuch. Call +91 70411 28201 or send a message." />
      <div className="container">
        <Tag>Contact</Tag>
        <Heading as="h1" size="" text="Get in touch" delay={0.2} />
        <Reveal delay={0.5}><p className="lead">Tell us about your business and what you want to grow. A few lines are enough to start.</p></Reveal>
        {callLink && <Reveal delay={0.6}><Button href={callLink} className="call-btn">Book a call</Button></Reveal>}
        <Reveal y={60} delay={0.2}>
          <form className="form-card" onSubmit={onSubmit} onInput={onInput} noValidate>
            <div className="form-grid">
              <Field label="Full name" name="name" error={errors.name}>{(p) => <input {...p} required autoComplete="name" placeholder="Full name" />}</Field>
              <Field label="Email or phone number" name="reach" error={errors.reach}>{(p) => <input {...p} required placeholder="Email or phone, any one" />}</Field>
              <Field label="Subject (optional)" name="subject">{(p) => <input {...p} placeholder="Subject" />}</Field>
              <Field label="Package or service" name="service" error={errors.service}>
                {(p) => (
                  <select {...p} key={chosen?.slug} required defaultValue={chosen?.name ?? ''}>
                    <option value="" disabled>Select one</option>
                    <optgroup label="Monthly packages">{packages.map((x) => <option key={x.slug} value={x.name}>{`${x.name} (${x.price} + GST)`}</option>)}</optgroup>
                    <optgroup label="Services">{services.map((s) => <option key={s.slug}>{s.title}</option>)}</optgroup>
                    <option>Something else</option>
                  </select>
                )}
              </Field>
              <Field label="Message" name="message" error={errors.message} className="full">{(p) => <textarea {...p} required placeholder="Write something" />}</Field>
            </div>
            <Button type="submit" icon={false} disabled={status === 'sending'}>Submit message</Button>
            <p className={`form-note ${status}`} role="status">{messages[status]}</p>
          </form>
        </Reveal>
        {cards.length > 0 && (
          <div className="contact-cards">
            {cards.map(({ icon: Icon, title, text, href }, i) => (
              <Reveal key={title} delay={i * 0.1}><a href={href} className="contact-card"><h2><Icon size={17} />{title}</h2><p>{text}</p></a></Reveal>
            ))}
          </div>
        )}
        {social.length > 0 && <p className="contact-social">{social.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}</p>}
      </div>
    </section>
  )
}
