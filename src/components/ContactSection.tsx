import { ArrowUpRight, Calendar, CheckCircle2, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SiteConfig } from '../data/profileData';

interface ContactSectionProps {
  config: SiteConfig;
  preselectedTopic?: string | null;
}

const DEFAULT_TOPICS = [
  'Data Labeling & Annotation Opportunity Consulting',
  'HITL Pipeline & Quality Calibration Advisory',
  '2D/4D Spatial & 3D HD Mapping Operations Setup',
  '1:1 Career Mentorship & Topmate Package',
  'Speaking / Workshop / Executive Advisory',
];

export function ContactSection({ config, preselectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(DEFAULT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
      setSubmitted(false);
    }
  }, [preselectedTopic]);

  const topicOptions = DEFAULT_TOPICS.includes(topic)
    ? DEFAULT_TOPICS
    : [topic, ...DEFAULT_TOPICS];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 15) {
      setError('Please share at least 15 characters about your opportunity or goal.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${encodeURIComponent(config.email)}?subject=${encodeURIComponent(
    `[Website Inquiry] ${topic} — ${name || 'Prospective Partner'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#08080B] py-20 text-slate-100 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Column: Connect With Babloo Jaiswal */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-red-400">Get In Touch</p>
              <h2
                className="font-display text-balance mt-3 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', lineHeight: 1.14 }}
              >
                Connect With {config.fullName}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                Exploring a data labeling &amp; annotation opportunity, scaling an HD mapping or
                HITL delivery center, or seeking 1:1 career mentorship? Reach out directly or book a
                session on Topmate.
              </p>

              {/* Direct Contact Channels */}
              <div className="mt-8 space-y-3.5">
                <a
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0D0D11] p-4 transition-colors duration-150 hover:border-red-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="truncate tabular-nums text-sm font-semibold text-white">
                      {config.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${config.email}`}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0D0D11] p-4 transition-colors duration-150 hover:border-red-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-white">{config.email}</p>
                  </div>
                </a>

                <a
                  href={config.topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D0D11] p-4 transition-colors duration-150 hover:border-red-500/40"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Topmate 1:1 Booking</p>
                      <p className="truncate text-sm font-semibold text-white">
                        topmate.io/babloo_jaiswal
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={config.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D0D11] p-4 transition-colors duration-150 hover:border-red-500/40"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn Profile &amp; Activity</p>
                      <p className="truncate text-sm font-semibold text-white">
                        in/babloo-jaiswal-93531899
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Start a Conversation / Consulting Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-8">
              {submitted ? (
                <div className="flex h-full flex-col justify-between py-4">
                  <div>
                    <div className="flex items-center gap-2 text-red-400">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span className="text-sm font-semibold">Message Ready to Send</span>
                    </div>
                    <h3 className="font-display mt-3 text-2xl font-bold text-white">
                      Thank you, {name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      Your inquiry regarding <span className="text-white">{topic}</span> is ready.
                      Send it directly via your email app or pick an immediate consultation slot on
                      Topmate.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-red-500"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <a
                      href={config.topmateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 whitespace-nowrap hover:border-white/35 hover:text-white"
                    >
                      <span>Book on Topmate</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="min-h-[44px] px-3 text-xs font-medium text-slate-400 hover:text-white"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Start a Consulting or Mentorship Conversation
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Share your data labeling opportunity, annotation pipeline challenge, or career
                      goal.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        required
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                      Topic / Consulting Scope
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070709] px-3.5 py-2.5 text-sm text-white focus:border-red-500 focus:outline-none"
                    >
                      {topicOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your data annotation opportunity, team scale, target SLAs, or mentorship goals..."
                      required
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      Error: {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-400">Responds within 24–48 hours</span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500"
                    >
                      <span>Let&apos;s Collaborate</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
