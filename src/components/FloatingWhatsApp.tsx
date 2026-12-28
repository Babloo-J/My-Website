import { Clock, MessageCircle } from 'lucide-react';

const WHATSAPP_CHAT_URL = 'https://wa.me/919051039090';

export function FloatingWhatsApp() {
  return (
    <div className="group fixed right-5 bottom-5 z-30 flex items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Hover / Focus Tooltip with IST Hours */}
      <div
        role="tooltip"
        className="pointer-events-none hidden translate-x-1 flex-col rounded-xl border border-white/15 bg-[#0D0D11]/95 px-3.5 py-2 text-right opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 sm:flex"
      >
        <span className="text-xs font-semibold text-white whitespace-nowrap">
          Chat on WhatsApp
        </span>
        <span className="mt-0.5 inline-flex items-center justify-end gap-1 text-[11px] text-slate-400 whitespace-nowrap">
          <Clock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>10:00 AM – 7:00 PM IST · Mon–Fri</span>
        </span>
      </div>

      {/* Floating Action Button */}
      <a
        href={WHATSAPP_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (10:00 AM to 7:00 PM IST, Monday to Friday)"
        className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-600 text-white shadow-lg shadow-emerald-950/50 transition-all duration-200 hover:scale-105 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
