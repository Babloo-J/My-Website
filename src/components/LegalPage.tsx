import { ArrowLeft, ArrowUpRight, Clock, Mail, MessageCircle } from 'lucide-react';
import { useEffect } from 'react';

export type LegalTabId = 'terms' | 'privacy' | 'refund' | 'disclaimer' | 'cookies';

interface LegalPageProps {
  activeTab: LegalTabId;
  email: string;
  fullName: string;
  location: string;
  whatsappUrl: string;
  onSelectTab: (tab: LegalTabId) => void;
  onBackHome: () => void;
}

interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  highlight?: string;
}

interface LegalTabConfig {
  id: LegalTabId;
  label: string;
  shortLabel: string;
  title: string;
  summary: string;
  sections: PolicySection[];
}

const LEGAL_UPDATED = 'December 2026';
const SUPPORT_HOURS = '10:00 AM to 7:00 PM IST, Monday to Friday';

function buildLegalTabs(fullName: string, email: string, location: string): LegalTabConfig[] {
  return [
    {
      id: 'terms',
      label: 'Terms and Conditions',
      shortLabel: 'Terms & Conditions',
      title: 'Terms and Conditions',
      summary: `These Terms and Conditions govern your use of this website and any consulting, advisory, or mentorship engagement with ${fullName}.`,
      sections: [
        {
          heading: '1. Acceptance of Terms',
          paragraphs: [
            `By accessing this website, submitting an enquiry, messaging via WhatsApp, or booking a session through linked platforms such as Topmate, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using the website or services.`,
          ],
        },
        {
          heading: '2. Scope of Services',
          paragraphs: [
            `${fullName} provides independent advisory, consulting, and mentorship services across the following areas:`,
          ],
          bullets: [
            'AI Data Consulting (2D/3D/4D data labeling, computer vision, HD mapping, HITL quality pipelines, and operations scaling).',
            'Business Intelligence Consulting (Power BI, Tableau, Looker dashboards, data modeling, and KPI governance).',
            '1:1 Career Mentorship, resume reviews, LinkedIn audits, and leadership mock interviews booked via Topmate.',
            'Published articles, newsletters, and educational insights shared via the Blogs section and LinkedIn.',
          ],
        },
        {
          heading: '3. Client Agreements & Contracts',
          paragraphs: [
            'Formal consulting and implementation engagements are governed by a separate written contract, proposal, or Statement of Work (SOW) signed by both parties. Where a conflict arises between these website terms and a signed contract, the signed contract will prevail.',
          ],
        },
        {
          heading: '4. Client Responsibilities',
          paragraphs: [
            'To enable timely and accurate delivery, clients agree to provide complete, lawful, and accurate project information, data access, feedback, and approvals within mutually agreed timelines. Clients warrant that they hold the necessary rights and permissions for any datasets, documents, or materials shared during an engagement.',
          ],
        },
        {
          heading: '5. Confidentiality & Intellectual Property',
          paragraphs: [
            'All website content—including text, frameworks, sample dashboard previews, visuals, branding, and articles—remains the intellectual property of ' +
              fullName +
              ' unless otherwise attributed. You may not copy, republish, resell, or redistribute website content for commercial purposes without prior written consent.',
            'Non-public business information, datasets, resumes, and strategy details shared during enquiries or engagements are treated as confidential. Formal non-disclosure obligations for project work are detailed in the applicable client contract.',
          ],
        },
        {
          heading: '6. Third-Party Links & Platforms',
          paragraphs: [
            'This website links to third-party services including Topmate, LinkedIn, and WhatsApp for scheduling, content, and messaging. Your use of those services is governed by their respective terms and privacy policies.',
          ],
        },
        {
          heading: '7. Limitation of Liability',
          paragraphs: [
            `Advisory, consulting, and mentorship services are provided on a best-effort professional basis. To the fullest extent permitted by applicable law, ${fullName} shall not be liable for any indirect, incidental, consequential, or punitive damages, including loss of revenue, profit, data, or business opportunities arising from the use of this website or reliance on informational content.`,
          ],
        },
        {
          heading: '8. Governing Law & Jurisdiction',
          paragraphs: [
            `These Terms and Conditions are governed by the laws of India. Any dispute arising in connection with this website shall be subject to the exclusive jurisdiction of the competent courts in ${location}, unless otherwise specified in a signed client contract.`,
          ],
        },
        {
          heading: '9. Changes to These Terms',
          paragraphs: [
            'These terms may be updated periodically to reflect new offerings or regulatory requirements. Continued use of the website after updates are posted constitutes acceptance of the revised terms.',
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy Policy',
      shortLabel: 'Privacy Policy',
      title: 'Privacy Policy',
      summary: `This Privacy Policy explains what information is collected when you visit this website or get in touch with ${fullName}, how it is used, and how you can manage your data.`,
      sections: [
        {
          heading: '1. Information You Provide',
          paragraphs: [
            'When you submit an enquiry form, email directly, or start a WhatsApp chat, you may voluntarily share the following information:',
          ],
          bullets: [
            'Full name and contact details (email address and optional phone number).',
            'Company name, role, and the consulting or mentorship offering you are interested in.',
            'Project scope, reporting goals, annotation requirements, or any context included in your message.',
          ],
        },
        {
          heading: '2. How Your Information Is Used',
          paragraphs: ['Information you submit is used strictly for legitimate communication and service purposes:'],
          bullets: [
            `Responding to your enquiry sent to ${email} or via WhatsApp during business hours (${SUPPORT_HOURS}).`,
            'Preparing proposals, scoping discussions, Statements of Work, or discovery calls.',
            'Delivering agreed consulting, BI advisory, or mentorship services.',
            'Maintaining basic correspondence records and fulfilling legal or accounting obligations.',
          ],
        },
        {
          heading: '3. Data Sharing & Third-Party Services',
          paragraphs: [
            'Your personal information is never sold, rented, or traded to marketers or data brokers. Limited technical processing occurs only with trusted platforms you actively use or that deliver messages:',
          ],
          bullets: [
            'Email delivery infrastructure used to transmit website enquiry submissions securely to ' + email + '.',
            'WhatsApp (Meta) when you initiate a chat via the provided WhatsApp link.',
            'Topmate when you choose to schedule and pay for a 1:1 session.',
            'LinkedIn when you follow external links to view published articles and newsletters.',
          ],
        },
        {
          heading: '4. Data Security & Retention',
          paragraphs: [
            'Reasonable administrative and technical safeguards are used to protect submitted information from unauthorized access or disclosure. Correspondence is retained only for as long as necessary to address your enquiry, deliver services, or comply with applicable legal requirements.',
          ],
        },
        {
          heading: '5. Your Rights',
          paragraphs: [
            `You may request access to, correction of, or deletion of the personal details you have shared via this website at any time by writing to ${email}. Requests are reviewed during business hours (${SUPPORT_HOURS}).`,
          ],
        },
        {
          heading: '6. Policy Updates',
          paragraphs: [
            'This Privacy Policy may be revised from time to time. The latest revision date is displayed at the top of this page.',
          ],
        },
      ],
    },
    {
      id: 'refund',
      label: 'Cancellation and Refund Policy',
      shortLabel: 'Cancellation & Refund',
      title: 'Cancellation and Refund Policy',
      summary:
        'Cancellation, rescheduling, and refund terms depend on the engagement type. For consulting and project work, all specific terms are clearly mentioned in the contract.',
      sections: [
        {
          heading: '1. Consulting & Project Engagements (AI Data & BI Consulting)',
          highlight:
            'For all AI Data Consulting, Business Intelligence Consulting, and custom advisory engagements, cancellation, rescheduling, termination notice, milestone billing, and refund terms will be explicitly mentioned in the signed client contract / Statement of Work (SOW).',
          paragraphs: [
            'Because consulting scopes vary across short audits, multi-week dashboard builds, and ongoing operations advisory, exact commercial protections—including notice periods, fees for completed milestones, and eligibility for partial refunds—are documented and mutually agreed upon in writing before work begins.',
          ],
        },
        {
          heading: '2. 1:1 Mentorship & Advisory Sessions (Topmate Bookings)',
          paragraphs: [
            'For individual sessions booked through Topmate (such as Resume Reviews, LinkedIn Audits, Mock Interviews, or Priority AMAs), booking confirmation, rescheduling windows, cancellations, and refunds are governed by the policy displayed on Topmate at the time of booking.',
          ],
          bullets: [
            'If you need to reschedule a confirmed session, please notify in advance via Topmate or WhatsApp during business hours.',
            'No-shows without prior notice are generally non-refundable unless rescheduled at mutual discretion.',
            'If a session must be rescheduled from our side, you will be offered an alternative slot or a full refund for that session.',
          ],
        },
        {
          heading: '3. Requesting a Cancellation or Clarification',
          paragraphs: [
            `To request a cancellation, reschedule, or clarification regarding your contract terms, please write to ${email} with your name, booking or invoice reference, and engagement details. Enquiries are handled between ${SUPPORT_HOURS}.`,
          ],
        },
      ],
    },
    {
      id: 'disclaimer',
      label: 'Disclaimer',
      shortLabel: 'Disclaimer',
      title: 'Disclaimer',
      summary:
        'Important context regarding informational content, sample visuals, benchmarks, and advisory outcomes presented on this website.',
      sections: [
        {
          heading: '1. Informational Purpose Only',
          paragraphs: [
            'Articles, Human In The Loop newsletter summaries, LinkedIn field notes, frameworks, and guides published on this website are provided for educational and informational purposes only. They do not constitute legal, tax, accounting, investment, or regulatory advice.',
          ],
        },
        {
          heading: '2. No Guaranteed Outcomes',
          paragraphs: [
            'Operational metrics highlighted on this website—such as accuracy improvements, time-per-task reductions, utilization gains, or career outcomes—reflect prior leadership experience in specific contexts. Future results depend on client execution, data quality, market conditions, and organizational factors and cannot be guaranteed.',
          ],
        },
        {
          heading: '3. Sample Dashboard Previews & Illustrations',
          paragraphs: [
            'Power BI, Tableau, Looker, and 2D/3D/4D annotation visuals displayed on this website are illustrative mockups and conceptual representations demonstrating layout, KPI hierarchy, and pipeline architecture. They do not represent confidential client data.',
          ],
        },
      ],
    },
    {
      id: 'cookies',
      label: 'Cookie & Storage Notice',
      shortLabel: 'Cookies & Storage',
      title: 'Cookie & Local Storage Notice',
      summary:
        'A transparent overview of how this website uses browser storage and how external linked services handle cookies.',
      sections: [
        {
          heading: '1. No Advertising or Tracking Pixels',
          paragraphs: [
            'This website does not deploy third-party advertising networks, behavioral tracking pixels, or cross-site profiling cookies.',
          ],
        },
        {
          heading: '2. Browser Local Storage',
          paragraphs: [
            'Minimal browser localStorage may be used solely to remember optional site customization preferences locally on your device. This information stays in your browser and is not transmitted to external marketing services.',
          ],
        },
        {
          heading: '3. Third-Party Sites',
          paragraphs: [
            'When you click outbound links to Topmate, LinkedIn, or WhatsApp, those platforms may set their own cookies in accordance with their respective privacy and cookie policies. You can manage or clear cookies and local storage anytime through your browser settings.',
          ],
        },
      ],
    },
  ];
}

export function LegalPage({
  activeTab,
  email,
  fullName,
  location,
  whatsappUrl,
  onSelectTab,
  onBackHome,
}: LegalPageProps) {
  const tabs = buildLegalTabs(fullName, email, location);
  const current = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  return (
    <div className="min-h-[82vh] bg-[#050505]">
      {/* Top Header */}
      <section className="subtle-grid-bg relative overflow-hidden border-b border-white/10 pt-10 pb-12 md:pt-14 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-red-600/8 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1100px] px-6">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              onBackHome();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>

          <p className="mt-7 text-sm font-medium tracking-wide text-red-400">
            Legal &amp; Governance
          </p>

          <h1
            className="font-display text-balance mt-2.5 font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', lineHeight: 1.1 }}
          >
            {current.title}
          </h1>

          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-slate-300">
            {current.summary}
          </p>

          <p className="mt-3 text-xs text-slate-500">Last updated: {LEGAL_UPDATED}</p>

          {/* Policy Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Legal policies"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Policy Content */}
      <section className="mx-auto max-w-[1100px] px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="space-y-8 rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-10 lg:col-span-8">
            {current.sections.map((section) => (
              <div
                key={section.heading}
                className="border-b border-white/10 pb-7 last:border-b-0 last:pb-0"
              >
                <h2 className="font-display text-lg font-bold text-white md:text-xl">
                  {section.heading}
                </h2>

                {section.highlight && (
                  <p className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-sm font-medium leading-relaxed text-slate-100">
                    {section.highlight}
                  </p>
                )}

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300 md:text-[15px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          {/* Right Contact Card */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#0D0D11] p-6">
              <h2 className="font-display text-lg font-bold text-white">Need Clarification?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly for questions about any policy, contract terms, or engagement
                details.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    `Policy Enquiry — ${current.title}`
                  )}`}
                  className="flex items-start gap-3 text-slate-200 transition-colors hover:text-red-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span className="break-all">{email}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-200 transition-colors hover:text-emerald-400"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1">
                    <span>WhatsApp Chat</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <div className="flex items-start gap-3 text-slate-400">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{SUPPORT_HOURS}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
