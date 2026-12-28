import { ArrowRight, ArrowUpRight, Check, Clock, Copy, Mail, MessageCircle } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SiteConfig } from '../data/profileData';

const WHATSAPP_CHAT_URL = 'https://wa.me/919051039090';
const SUPPORT_HOURS = '10:00 AM to 7:00 PM IST, Monday to Friday';

const HOME_ENQUIRY_OPTIONS = [
  'General Enquiry',
  'AI Data Consulting & Annotation',
  'Business Intelligence Consulting (Power BI / Tableau / Looker)',
  'Career Mentorship & Leadership Coaching',
  'Speaking, Panel or Advisory Collaboration',
];

interface ContactSectionProps {
  config: SiteConfig;
  preselectedTopic?: string | null;
}

export function ContactSection({ config, preselectedTopic }: ContactSectionProps) {
  const recipientEmail = (config.email || 'connectme@babloojaiswal.com').trim();
  const [selectedTopic, setSelectedTopic] = useState<string>(HOME_ENQUIRY_OPTIONS[0]);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'handoff' | 'error';
    text: string;
    subject?: string;
    body?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedTopic && preselectedTopic.trim()) {
      setSelectedTopic(preselectedTopic.trim());
    }
  }, [preselectedTopic]);

  const topicOptions = HOME_ENQUIRY_OPTIONS.includes(selectedTopic)
    ? HOME_ENQUIRY_OPTIONS
    : [selectedTopic, ...HOME_ENQUIRY_OPTIONS];

  async function handleCopyEnquiry(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setCopied(false);
    setFeedback(null);

    const enquirySubject = `Website Enquiry — ${selectedTopic}`;
    const formattedMessage = [
      `Topic: ${selectedTopic}`,
      company.trim() ? `Company / Role: ${company.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    const fullEmailBody = [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      company.trim() ? `Company / Role: ${company.trim()}` : null,
      `Topic: ${selectedTopic}`,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          phone: phone.trim(),
          message: formattedMessage,
          subject: enquirySubject,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok) {
        setFeedback({
          type: 'success',
          text: `Thank you, ${name.trim()}. Your enquiry has been sent to ${result?.to || recipientEmail}.`,
        });
        setName('');
        setSenderEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        return;
      }

      if (response.status === 503 || response.status === 404 || result?.code === 'SMTP_NOT_CONFIGURED') {
        setFeedback({
          type: 'handoff',
          text: `Your enquiry is ready to send directly to ${recipientEmail}. Click below to open your pre-filled email or copy the details.`,
          subject: enquirySubject,
          body: fullEmailBody,
        });
        return;
      }

      throw new Error(
        result?.error ||
          `Unable to deliver your enquiry automatically right now. Please send it directly to ${recipientEmail}.`
      );
    } catch (error) {
      const messageText =
        error instanceof Error && error.message && !error.message.includes('fetch')
          ? error.message
          : `Your enquiry is ready to send directly to ${recipientEmail}.`;
      setFeedback({
        type: 'handoff',
        text: messageText,
        subject: enquirySubject,
        body: fullEmailBody,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="bg-[#050505] py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-red-400">Start a Conversation</p>
              <h2
                className="font-display text-balance mt-2 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', lineHeight: 1.15 }}
              >
                Send an Enquiry
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Have a question about AI data operations, executive BI dashboards, or career
                mentorship? Send a message directly and receive a practical response with next steps.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>AI Data Labeling, 2D/3D/4D &amp; HD Mapping advisory</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>Power BI, Tableau &amp; Looker dashboard consulting</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>1:1 Career Mentorship, resume reviews &amp; mock interviews</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-white/10 pt-6 text-sm text-slate-400">
              <p>
                Direct Email:{' '}
                <a
                  href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                    `Website Enquiry — ${selectedTopic}`
                  )}`}
                  className="font-medium text-white underline decoration-white/20 underline-offset-4 transition-colors hover:text-red-400 hover:decoration-red-400"
                >
                  {recipientEmail}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Quick chat:</span>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </p>
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{SUPPORT_HOURS}</span>
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-8 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="home-topic"
                className="block text-xs font-semibold text-slate-300"
              >
                Enquiry Topic
              </label>
              <select
                id="home-topic"
                value={selectedTopic}
                onChange={(event) => setSelectedTopic(event.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-red-500"
              >
                {topicOptions.map((option) => (
                  <option key={option} value={option} className="bg-[#0D0D11] text-white">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="home-name"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="home-name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="home-email"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Work Email *
                </label>
                <input
                  id="home-email"
                  required
                  type="email"
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="home-phone"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Phone (Optional)
                </label>
                <input
                  id="home-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+91 98XXXXXX10"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="home-company"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Company / Role (Optional)
                </label>
                <input
                  id="home-company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="e.g. Ops Manager, Tech Co"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="home-message"
                className="block text-xs font-semibold text-slate-300"
              >
                How Can I Help? *
              </label>
              <textarea
                id="home-message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share a brief summary of your goals, challenge, or timeline..."
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500 disabled:opacity-60"
                >
                  <span>{sending ? 'Sending Enquiry…' : 'Send Enquiry'}</span>
                  {!sending && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>

                <a
                  href={config.topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span>Book a Session</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <span className="text-xs text-slate-500">Mapped to {recipientEmail}</span>
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-sm leading-relaxed ${
                  feedback.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                    : feedback.type === 'handoff'
                      ? 'border-white/15 bg-[#07070A] text-slate-200'
                      : 'border-red-500/30 bg-red-500/10 text-red-200'
                }`}
              >
                <p>{feedback.text}</p>
                {feedback.type !== 'success' && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                        feedback.subject || `Website Enquiry — ${selectedTopic}`
                      )}&body=${encodeURIComponent(
                        feedback.body ||
                          `Name: ${name}\nEmail: ${senderEmail}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`
                      )}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email {recipientEmail}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyEnquiry(
                          `To: ${recipientEmail}\nSubject: ${
                            feedback.subject || `Website Enquiry — ${selectedTopic}`
                          }\n\n${
                            feedback.body ||
                            `Name: ${name}\nEmail: ${senderEmail}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`
                          }`
                        )
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-white/35"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied Details</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Enquiry Details</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
