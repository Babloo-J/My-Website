import { ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { LinkedInBlogPost } from '../data/profileData';

interface BlogPostModalProps {
  post: LinkedInBlogPost | null;
  linkedinActivityUrl: string;
  onClose: () => void;
}

export function BlogPostModal({
  post,
  linkedinActivityUrl,
  onClose,
}: BlogPostModalProps) {
  useEffect(() => {
    if (!post) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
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
              <span className="text-red-400">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
            <h3
              id="blog-modal-title"
              className="font-display mt-2 text-2xl font-bold leading-snug text-white"
            >
              {post.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-4 text-sm leading-relaxed tracking-[0.01em] text-slate-300 md:text-base">
          {post.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Key Takeaways */}
        <div className="mt-6 rounded-xl border border-white/10 bg-[#070709] p-5">
          <h4 className="font-display text-sm font-semibold text-white">Key Takeaways</h4>
          <ul className="mt-3 space-y-2">
            {post.takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-white/35 hover:text-white"
          >
            Close
          </button>

          <a
            href={post.linkedinPostUrl || linkedinActivityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
          >
            <span>
              {post.linkedinPostUrl?.includes('/pulse/')
                ? 'Read Full Article on LinkedIn'
                : 'Open LinkedIn Activity Feed'}
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
