import { ArrowRight, ArrowUpRight, Check, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ANNOTATION_2D_URL,
  ANNOTATION_3D_URL,
  ANNOTATION_4D_URL,
  ConsultingTrack,
} from '../data/profileData';

interface DataLabelingConsultingSectionProps {
  tracks: ConsultingTrack[];
  topmateUrl: string;
  onInquireConsulting: (trackTitle: string) => void;
}

interface AnnotationShowcaseItem {
  id: '2d' | '3d' | '4d';
  index: string;
  dimension: string;
  title: string;
  caption: string;
  scope: string;
  src: string;
  alt: string;
}

const ANNOTATION_SHOWCASE: AnnotationShowcaseItem[] = [
  {
    id: '2d',
    index: '01.',
    dimension: '2D Computer Vision',
    title: 'Bounding Box & Semantic Segmentation',
    caption:
      'High-precision object detection, polygon lane masks, traffic signal classification, and AI-generated video description validation.',
    scope: 'Bounding Box · Polygon · Polyline · Keypoint',
    src: ANNOTATION_2D_URL,
    alt: '2D computer vision object detection and semantic lane segmentation visualization',
  },
  {
    id: '3d',
    index: '02.',
    dimension: '3D HD Mapping',
    title: 'LiDAR Point-Cloud & Base/Live Maps',
    caption:
      'Centimeter-accurate 3D cuboids, lane boundaries, road topology, and static infrastructure mapping for safe autonomous navigation.',
    scope: 'Base Maps · Live Maps · Semantic Maps · 3D Cuboids',
    src: ANNOTATION_3D_URL,
    alt: '3D LiDAR point-cloud and High-Definition autonomous driving map annotation visualization',
  },
  {
    id: '4d',
    index: '03.',
    dimension: '4D Spatial-Temporal',
    title: 'Multi-Sensor Trajectory & Edge-Case Curation',
    caption:
      'Cross-frame sensor fusion tracking vehicles, occlusions, temporary construction zones, and emergency-vehicle anomalies over time.',
    scope: 'Multi-Sensor Fusion · Temporal Tracking · Edge Cases',
    src: ANNOTATION_4D_URL,
    alt: '4D spatial-temporal autonomous vehicle trajectory tracking and sensor fusion visualization',
  },
];

export function DataLabelingConsultingSection({
  tracks,
  topmateUrl,
  onInquireConsulting,
}: DataLabelingConsultingSectionProps) {
  const [failedVisuals, setFailedVisuals] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<AnnotationShowcaseItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const markVisualFailed = (id: string) => {
    setFailedVisuals((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="consulting"
      className="border-y border-white/10 bg-[#08080B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-red-400">
              Dedicated Consulting Service · AI Data &amp; Spatial Ops
            </p>
            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.8rem)', lineHeight: 1.13 }}
            >
              Data Labeling &amp; Annotation Opportunity Consulting
            </h2>
            <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-slate-300">
              A dedicated advisory practice for founders, AI product teams, and BPO/delivery
              organizations evaluating or scaling high-accuracy Data Labeling, 2D/3D/4D Computer
              Vision, HD Mapping, and Human-in-the-Loop (HITL) annotation operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <a
              href={topmateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500"
            >
              <span>Book Advisory Call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Dedicated 3-Column 2D / 3D / 4D Visual Showcase Gallery */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-white md:text-xl">
              2D, 3D &amp; 4D Annotation Modalities We Architect
            </h3>
            <p className="text-xs text-slate-400">Select any visualization to inspect in detail</p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ANNOTATION_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D11] transition-colors duration-150 hover:border-red-500/45"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.dimension}: ${item.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black text-left"
                >
                  {!failedVisuals[item.id] ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markVisualFailed(item.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-900 to-black p-6">
                      <span className="font-display text-sm font-semibold text-slate-300">
                        {item.dimension}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />

                  <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/70 text-slate-200 transition-colors group-hover:border-red-500/60 group-hover:text-white">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <span className="tabular-nums font-semibold text-red-400">{item.index}</span>
                      <span>{item.dimension}</span>
                    </div>
                    <h4 className="font-display mt-2 text-base font-bold text-white md:text-lg">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.caption}</p>
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-3 text-xs font-medium text-slate-300">
                    {item.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Operational Proof Strip Adjacent to Consulting Scope */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-red-500/20 bg-[#0D0D11] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4">
            <p className="font-display tabular-nums text-xl font-bold text-white">600–700+ HC</p>
            <p className="mt-1 text-xs text-slate-400">
              Multi-site annotation &amp; HD mapping teams scaled across 5 locations
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="font-display tabular-nums text-xl font-bold text-red-400">
              87% → 95% Accuracy
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Quality calibration lift while cutting Time per Task from 25 to 18 mins
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="font-display tabular-nums text-xl font-bold text-orange-400">
              70% → 88% Utilization
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Queue optimization &amp; Power BI dashboards cutting reporting time by 50%
            </p>
          </div>
        </div>

        {/* 2x2 Dedicated Consulting Tracks Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {tracks.map((track) => (
            <article
              key={track.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D11] p-7 transition-colors duration-150 hover:border-red-500/40"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="tabular-nums font-semibold text-red-400">{track.index}</span>
                  <span>{track.audience}</span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-white">{track.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{track.summary}</p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {track.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-slate-400">{track.benchmark}</p>

                <button
                  type="button"
                  onClick={() => onInquireConsulting(track.title)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-red-400 whitespace-nowrap transition-colors hover:text-red-300"
                >
                  <span>Discuss This Scope</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="annotation-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D11] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-red-400">{lightboxItem.dimension}</p>
                <h3
                  id="annotation-lightbox-title"
                  className="font-display text-lg font-bold text-white"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close annotation preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-black">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <p className="text-sm text-slate-300">{lightboxItem.caption}</p>
              <button
                type="button"
                onClick={() => {
                  const title = lightboxItem.title;
                  setLightboxItem(null);
                  onInquireConsulting(`Data Labeling Consulting — ${title}`);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-red-500"
              >
                <span>Inquire About This Pipeline</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
