import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { BlogCategory, LinkedInBlogPost } from '../data/profileData';

interface BlogSectionProps {
  posts: LinkedInBlogPost[];
  linkedinActivityUrl: string;
  onSelectPost: (post: LinkedInBlogPost) => void;
  onOpenNewsletter: () => void;
}

type BlogFilter = 'All Posts' | BlogCategory;

const BLOG_FILTERS: BlogFilter[] = [
  'All Posts',
  'Data Labeling & AI',
  'HD Mapping',
  'Operations & Leadership',
];

export function BlogSection({
  posts,
  linkedinActivityUrl,
  onSelectPost,
  onOpenNewsletter,
}: BlogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>('All Posts');

  const visiblePosts =
    activeFilter === 'All Posts'
      ? posts
      : posts.filter((post) => post.category === activeFilter);

  return (
    <section
      id="blog"
      className="border-y border-white/10 bg-[#08080B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header modeled on mohitkoli.in "Inside the Mind / Start Here on the Blog" */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Inside the Mind · LinkedIn Insights</p>
            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', lineHeight: 1.15 }}
            >
              Featured Posts &amp; Field Notes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Practical perspectives on HITL data labeling, 3D HD mapping, AI operations governance,
              and scaling high-accuracy teams—linked directly to my LinkedIn activity feed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="#/newsletter"
              onClick={(e) => {
                e.preventDefault();
                onOpenNewsletter();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
            >
              <span>Human In The Loop (10 Articles)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={linkedinActivityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-400 whitespace-nowrap shrink-0 transition-colors hover:text-red-300"
            >
              <span>View All LinkedIn Posts</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Functional Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter blog posts by topic"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
        >
          {BLOG_FILTERS.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option)}
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* 3-Column Dark Editorial Blog Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D11] p-7 transition-colors duration-150 hover:border-red-500/40"
            >
              <div>
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="text-red-400">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-display mt-3.5 text-lg font-bold leading-snug text-white md:text-xl">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:text-red-400"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={post.linkedinPostUrl || linkedinActivityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-slate-400 whitespace-nowrap transition-colors hover:text-red-400"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
