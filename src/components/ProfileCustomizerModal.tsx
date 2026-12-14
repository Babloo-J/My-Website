import { Check, Plus, RotateCcw, Upload, X } from 'lucide-react';
import { ChangeEvent, useEffect, useState } from 'react';
import {
  BlogCategory,
  ExperienceItem,
  LinkedInBlogPost,
  SiteConfig,
  TopmateService,
} from '../data/profileData';

interface ProfileCustomizerModalProps {
  open: boolean;
  config: SiteConfig;
  onSave: (nextConfig: SiteConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function ProfileCustomizerModal({
  open,
  config,
  onSave,
  onReset,
  onClose,
}: ProfileCustomizerModalProps) {
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [activeTab, setActiveTab] = useState<'profile' | 'journey' | 'services' | 'posts'>(
    'profile'
  );
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(config);
    setSavedNotice(false);
  }, [config, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleAvatarUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({
          ...prev,
          avatarUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const updateExperienceField = (
    id: string,
    field: keyof Pick<ExperienceItem, 'period' | 'location' | 'role' | 'organization' | 'summary'>,
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const updateServiceField = (
    id: string,
    field: keyof Pick<TopmateService, 'title' | 'duration' | 'price' | 'bookingUrl'>,
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((svc) => (svc.id === id ? { ...svc, [field]: value } : svc)),
    }));
  };

  const updatePostField = (
    id: string,
    field: keyof Pick<
      LinkedInBlogPost,
      'title' | 'date' | 'excerpt' | 'linkedinPostUrl' | 'category'
    >,
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((post) =>
        post.id === id
          ? {
              ...post,
              [field]: field === 'category' ? (value as BlogCategory) : value,
            }
          : post
      ),
    }));
  };

  const addNewLinkedInPost = () => {
    const newPost: LinkedInBlogPost = {
      id: `post-${Date.now()}`,
      category: 'Data Labeling & AI',
      date: 'LinkedIn Post',
      readTime: '3 min read',
      title: 'New LinkedIn Post Headline',
      excerpt: 'Paste a short summary of your LinkedIn post here.',
      takeaways: ['Key takeaway from this LinkedIn post'],
      body: ['Paste the full text or commentary of your LinkedIn post here.'],
      linkedinPostUrl: draft.linkedinActivityUrl,
    };
    setDraft((prev) => ({
      ...prev,
      blogPosts: [newPost, ...prev.blogPosts],
    }));
  };

  const handleSave = () => {
    const parts = draft.fullName.trim().split(/\s+/);
    const firstName = parts[0] || draft.firstName;
    const lastName = parts.slice(1).join(' ') || draft.lastName;
    onSave({ ...draft, firstName, lastName });
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D11] text-slate-100 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <h3 id="customizer-title" className="font-display text-xl font-bold text-white">
              Edit Site, LinkedIn Posts &amp; Topmate Services
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Update your profile details, CV roles, LinkedIn blog posts, or Topmate pricing.
              Changes save in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="border-b border-white/10 bg-[#08080B] px-6 py-3">
          <div className="inline-flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0D0D11] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'profile'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Profile &amp; Hero
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('journey')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'journey'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Experience ({draft.experience.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('services')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'services'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Topmate ({draft.services.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('posts')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'posts'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LinkedIn Blog ({draft.blogPosts.length})
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Full Name</label>
                  <input
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => setDraft((prev) => ({ ...prev, fullName: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">
                    Hero Role Accent Line
                  </label>
                  <input
                    type="text"
                    value={draft.heroRoleLine}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, heroRoleLine: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">
                  Hero Intro Paragraph
                </label>
                <textarea
                  rows={3}
                  value={draft.heroSubheadline}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, heroSubheadline: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Location</label>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) => setDraft((prev) => ({ ...prev, location: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Phone</label>
                  <input
                    type="text"
                    value={draft.phone}
                    onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Email</label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">LinkedIn URL</label>
                  <input
                    type="url"
                    value={draft.linkedinUrl}
                    onChange={(e) => setDraft((prev) => ({ ...prev, linkedinUrl: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Topmate URL</label>
                  <input
                    type="url"
                    value={draft.topmateUrl}
                    onChange={(e) => setDraft((prev) => ({ ...prev, topmateUrl: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070709] px-3.5 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#070709] p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-white">Update Portrait Photo</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Upload a different headshot to preview it immediately in the hero section.
                    </p>
                  </div>
                  <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white hover:border-red-500/60">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Choose Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'journey' && (
            <div className="space-y-5">
              {draft.experience.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-[#070709] p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Period</label>
                      <input
                        type="text"
                        value={item.period}
                        onChange={(e) => updateExperienceField(item.id, 'period', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Location</label>
                      <input
                        type="text"
                        value={item.location}
                        onChange={(e) => updateExperienceField(item.id, 'location', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Role</label>
                      <input
                        type="text"
                        value={item.role}
                        onChange={(e) => updateExperienceField(item.id, 'role', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Company</label>
                      <input
                        type="text"
                        value={item.organization}
                        onChange={(e) =>
                          updateExperienceField(item.id, 'organization', e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-12">
                      <label className="block text-xs font-semibold text-slate-300">Summary</label>
                      <textarea
                        rows={2}
                        value={item.summary}
                        onChange={(e) => updateExperienceField(item.id, 'summary', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-xs text-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-5">
              {draft.services.map((svc) => (
                <div key={svc.id} className="rounded-xl border border-white/10 bg-[#070709] p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-6">
                      <label className="block text-xs font-semibold text-slate-300">
                        {svc.index} Session Title
                      </label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => updateServiceField(svc.id, 'title', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Duration</label>
                      <input
                        type="text"
                        value={svc.duration}
                        onChange={(e) => updateServiceField(svc.id, 'duration', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-300">Price</label>
                      <input
                        type="text"
                        value={svc.price}
                        onChange={(e) => updateServiceField(svc.id, 'price', e.target.value)}
                        placeholder="e.g. ₹999"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-12">
                      <label className="block text-xs font-semibold text-slate-300">
                        Direct Topmate Service URL
                      </label>
                      <input
                        type="text"
                        value={svc.bookingUrl}
                        onChange={(e) => updateServiceField(svc.id, 'bookingUrl', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-xs text-slate-300 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Paste exact headlines, excerpts, and direct LinkedIn post permalinks to feature
                  them in the Blog section.
                </p>
                <button
                  type="button"
                  onClick={addNewLinkedInPost}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-600/15 px-3.5 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-600/25"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add LinkedIn Post</span>
                </button>
              </div>

              {draft.blogPosts.map((post) => (
                <div key={post.id} className="rounded-xl border border-white/10 bg-[#070709] p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label className="block text-xs font-semibold text-slate-300">
                        Post Headline
                      </label>
                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => updatePostField(post.id, 'title', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-xs font-semibold text-slate-300">Topic</label>
                      <select
                        value={post.category}
                        onChange={(e) => updatePostField(post.id, 'category', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      >
                        <option value="Data Labeling & AI">Data Labeling &amp; AI</option>
                        <option value="HD Mapping">HD Mapping</option>
                        <option value="Operations & Leadership">Operations &amp; Leadership</option>
                      </select>
                    </div>
                    <div className="sm:col-span-12">
                      <label className="block text-xs font-semibold text-slate-300">Excerpt</label>
                      <textarea
                        rows={2}
                        value={post.excerpt}
                        onChange={(e) => updatePostField(post.id, 'excerpt', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-xs text-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <label className="block text-xs font-semibold text-slate-300">
                        Direct LinkedIn Post URL
                      </label>
                      <input
                        type="url"
                        value={post.linkedinPostUrl}
                        onChange={(e) =>
                          updatePostField(post.id, 'linkedinPostUrl', e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-xs text-slate-300 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-xs font-semibold text-slate-300">
                        Date / Label
                      </label>
                      <input
                        type="text"
                        value={post.date}
                        onChange={(e) => updatePostField(post.id, 'date', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0D0D11] px-3 py-1.5 text-xs text-slate-300 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#08080B] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset to Defaults</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 hover:border-white/35 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-500"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
