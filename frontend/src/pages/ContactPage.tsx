import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { postJson } from '../api/client.ts'
import styles from './ContactPage.module.css'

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
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required maxLength={100} autoComplete="name" />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" />
        </div>
        <div className={styles.field}>
          <label htmlFor="body">Message</label>
          <div className={styles.composer}>
            <textarea id="body" name="body" required minLength={10} maxLength={5000} rows={6} />
            <button type="submit" className={styles.button} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
        <div aria-hidden="true" className={styles.honeypot}>
          <label htmlFor="hp_check">Leave this field empty</label>
          <input id="hp_check" name="hp_check" tabIndex={-1} autoComplete="off" />
        </div>
      </form>
      {status === 'sent' && <p role="status">Thanks! Your message was sent.</p>}
      {status === 'error' && (
        <p role="alert">Sorry, your message could not be sent. Please try again later.</p>
      )}
    </section>
  )
}
