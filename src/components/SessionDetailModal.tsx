import { ArrowUpRight, Check, ClipboardCheck, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TopmateService } from '../data/profileData';

interface SessionDetailModalProps {
  service: TopmateService | null;
  topmateUrl: string;
  onClose: () => void;
}

export function SessionDetailModal({
  service,
  topmateUrl,
  onClose,
}: SessionDetailModalProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [goalNote, setGoalNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCheckedItems({});
    setGoalNote('');
    setCopied(false);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const isInternal = service.bookingUrl.startsWith('#');
  const resolvedHref = isInternal ? service.bookingUrl : service.bookingUrl || topmateUrl;

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyBrief = async () => {
    const completed = service.howToPrepare
      .map((item, idx) => `${checkedItems[idx] ? '[x]' : '[ ]'} ${item}`)
      .join('\n');
    const brief = `Session: ${service.title} (${service.duration})\n\nMy Goal & Context:\n${
      goalNote.trim() || '(Add your role, target outcome, and key questions here)'
    }\n\nPreparation Checklist:\n${completed}`;

    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D0D11] p-6 text-slate-100 shadow-2xl md:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="tabular-nums font-semibold text-red-400">{service.index}</span>
              <span>{service.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{service.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-semibold text-white">{service.price}</span>
            </div>
            <h3
              id="session-modal-title"
              className="font-display mt-2 text-2xl font-bold text-white"
            >
              {service.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close session checklist"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-5 space-y-6">
          <p className="text-sm leading-relaxed text-slate-300">{service.summary}</p>

          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Interactive Pre-Session Checklist
            </h4>
            <p className="mt-1 text-xs text-slate-400">
              Check off each item before your Topmate call so every minute focuses on live feedback.
            </p>
            <ul className="mt-3 space-y-2">
              {service.howToPrepare.map((item, idx) => {
                const checked = Boolean(checkedItems[idx]);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className="flex min-h-[40px] w-full items-start gap-3 rounded-lg border border-white/10 bg-[#070709] px-3.5 py-2.5 text-left text-sm transition-colors hover:border-white/25"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-red-500 bg-red-600 text-white'
                            : 'border-white/25 bg-transparent'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <span className={checked ? 'text-slate-500 line-through' : 'text-slate-200'}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#070709] p-4">
            <h4 className="font-display text-sm font-semibold text-white">
              What You Walk Away With
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{service.deliverables}</p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="prep-note" className="font-display text-sm font-semibold text-white">
                Draft Your Topmate Intake Note (Optional)
              </label>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300"
              >
                {copied ? (
                  <>
                    <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy note for Topmate</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="prep-note"
              rows={3}
              value={goalNote}
              onChange={(e) => setGoalNote(e.target.value)}
              placeholder="Write your current role, LinkedIn/resume link, and the top 2 questions you want answered..."
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div>
            {service.id === 'resume-review' && (
              <a
                href="https://resumetemplates.babloojaiswal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-red-400 transition-colors hover:text-red-300"
              >
                <span>Open Resume Templates &amp; Editor</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-white/35 hover:text-white"
            >
              Close
            </button>

          <a
            href={resolvedHref}
            target={isInternal ? undefined : '_blank'}
            rel={isInternal ? undefined : 'noopener noreferrer'}
            onClick={isInternal ? onClose : undefined}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
          >
            <span>{isInternal ? 'Go to Contact Form' : 'Continue to Topmate'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          </div>
        </div>
      </div>
    </div>
  );
}
