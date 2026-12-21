'use client'
import { useState } from 'react'
import { Printer, Send } from 'lucide-react'
export function Print() {
  return (
    <button type="button" className="btn no-print" onClick={() => window.print()}>
      <Printer size={17} /> Print or save as PDF
    </button>
  )
}
export function Inquiry({ enabled }: { enabled: boolean }) {
  const [busy, setBusy] = useState(false)
  const [status, report] = useState('')
  return (
    <form
      className="inquiry"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!enabled || busy) return
        const form = e.currentTarget
        setBusy(true)
        report('')
        try {
          const response = await fetch('/api/inquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          })
          const data = await response.json()
          if (response.ok && data.accepted) {
            form.reset()
            report('Thank you. Your message was accepted for delivery.')
          } else report(data.error || 'Unable to send your inquiry.')
        } catch {
          report('Delivery could not be confirmed. Please try again later.')
        } finally {
          setBusy(false)
        }
      }}
    >
      <h2>Send an inquiry</h2>
      {!enabled && (
        <p>
          Online inquiries are currently unavailable. Please write to the headquarters address listed
          here.
        </p>
      )}
      <fieldset disabled={!enabled || busy}>
        <label>
          Your name
          <input required name="name" autoComplete="name" minLength={2} maxLength={100} />
        </label>
        <label>
          Email address
          <input required name="email" autoComplete="email" type="email" maxLength={254} />
        </label>
        <label hidden>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label>
          Message
          <textarea name="message" required rows={5} minLength={10} maxLength={3000} />
        </label>
        <button type="submit" className="btn">
          {busy ? 'Sending…' : 'Send inquiry'} <Send size={16} />
        </button>
      </fieldset>
      <div role="status">{status}</div>
    </form>
  )
}
