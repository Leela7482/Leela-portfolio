import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react'

const emailAddress = 'bethaleelalakshmiteja@gmail.com'

export function ContactForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const subject = String(data.get('subject')).trim()
    const body = [
      `From: ${String(data.get('name')).trim()}`,
      `Email: ${String(data.get('email')).trim()}`,
      '',
      String(data.get('message')).trim(),
    ].join('\n')
    const mailto = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setStatus('Your email app will open with your message ready to send.')
    window.location.href = mailto
  }

  return (
    <form className="contact-form glass-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Your name</span>
          <input name="name" type="text" placeholder="Jane Smith" autoComplete="name" required minLength={2} />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" placeholder="jane@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" type="text" placeholder="Let's talk about..." required minLength={3} />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" placeholder="Tell me a little about what you have in mind..." rows={5} required minLength={10} />
      </label>
      <button className="button button-primary form-submit" type="submit">
        Send message <Send size={16} />
      </button>
      {status && <p className="form-status" role="status"><CheckCircle2 size={16} />{status}</p>}
      <p className="form-note">No backend is connected. Your default email app will open to send this message.</p>
      <a className="form-email-link" href={`mailto:${emailAddress}`}>Or email me directly <ArrowUpRight size={14} /></a>
    </form>
  )
}
