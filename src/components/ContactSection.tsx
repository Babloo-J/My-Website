import { FormEvent, useState } from 'react';

interface ContactSectionProps {
  config?: { firstName?: string; lastName?: string };
  preselectedTopic?: string | null;
}

export function ContactSection({ config, preselectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          subject: preselectedTopic || 'New website enquiry'
        })
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send enquiry.');

      setStatus('Thank you. Your enquiry has been sent successfully.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to send enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-20">
      <div className="mb-8">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-slate-400">Contact</p>
        <h2 className="text-3xl font-semibold text-white">Send an enquiry</h2>
        <p className="mt-3 text-slate-300">
          Complete the form and your enquiry will be sent directly by email.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
        <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email" className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
        <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number (optional)" className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
        <textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="How can I help?" rows={6} className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
        <button disabled={sending} type="submit" className="rounded-lg bg-white px-5 py-3 font-medium text-slate-900 disabled:opacity-60">
          {sending ? 'Sending…' : 'Send enquiry'}
        </button>
        {status && <p role="status" className="text-sm text-slate-200">{status}</p>}
      </form>
    </section>
  );
}
