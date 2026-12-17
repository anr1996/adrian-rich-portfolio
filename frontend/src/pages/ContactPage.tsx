import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { postJson } from '../api/client.ts'

type SendStatus = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactPage() {
  const [status, setStatus] = useState<SendStatus>('idle')

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      await postJson('/api/contact', {
        name: data.get('name'),
        email: data.get('email'),
        body: data.get('body'),
        website: data.get('hp_check'),
      })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section>
      <h1>Contact</h1>
      <p>Send me a message and I'll reply by email.</p>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required maxLength={100} autoComplete="name" />
        </p>
        <p>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" />
        </p>
        <p>
          <label htmlFor="body">Message</label>
          <textarea id="body" name="body" required minLength={10} maxLength={5000} rows={6} />
        </p>
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px' }}>
          <label htmlFor="hp_check">Leave this field empty</label>
          <input id="hp_check" name="hp_check" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
      </form>
      {status === 'sent' && <p role="status">Thanks! Your message was sent.</p>}
      {status === 'error' && (
        <p role="alert">Sorry, your message could not be sent. Please try again later.</p>
      )}
    </section>
  )
}
