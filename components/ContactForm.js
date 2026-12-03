'use client';

import { useState } from 'react';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitForm(event) {
    event.preventDefault();
    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({ type: 'error', message: result.error || 'Your message could not be sent. Please try again.' });
        return;
      }

      setForm(initialForm);
      setStatus({ type: 'success', message: result.message || 'Your message has been sent. Thank you for reaching out.' });
    } catch {
      setStatus({ type: 'error', message: 'A connection error occurred. Please try again.' });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <h2>Send a note</h2>
      <p className="form-intro">I usually respond within 24 hours.</p>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" value={form.name} onChange={updateField} autoComplete="name" required />
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" required />
      <label htmlFor="contact-subject">Subject</label>
      <input id="contact-subject" name="subject" value={form.subject} onChange={updateField} required />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={updateField} required />
      {status && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
      <button className="button button-dark" type="submit" disabled={isSending}>
        {isSending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
