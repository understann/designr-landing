import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';

interface PresetItem {
  id: string;
  name: string;
  size: string;
  summary: string;
  skill: string;
  prompt: string;
  previewTitle: string;
  previewPoints: string[];
  accentBg: string;
}

const PRESETS: PresetItem[] = [
  {
    id: 'pitch',
    name: 'Pitch Deck',
    size: '1920 × 1080',
    summary: 'Investor storylines with crisp KPI bento grids and clean hierarchy.',
    skill: '/pitch-storyline',
    prompt: 'Draft a 10-slide Series A deck with clean metrics and generous whitespace.',
    previewTitle: 'Why teams switch to local-first design.',
    previewPoints: ['3.4× faster deck iteration', 'Zero vendor lock-in JSON', 'Instant PDF export'],
    accentBg: 'from-[#FF5C28] to-[#FF8A4C]',
  },
  {
    id: 'instagram',
    name: 'Instagram Carousel',
    size: '1080 × 1350',
    summary: '4:5 vertical storytelling frames with bold display type and photo masks.',
    skill: '/social-carousel',
    prompt: 'Create a 5-card 4:5 launch carousel with arch photo frames and orange highlights.',
    previewTitle: '5 shortcuts that double your slide speed.',
    previewPoints: ['Swipe-ready 4:5 framing', 'Auto-balanced safe margins', 'Batch PNG export'],
    accentBg: 'from-[#EA580C] to-[#FB923C]',
  },
  {
    id: 'architecture',
    name: 'Architecture Diagram',
    size: '1920 × 1080',
    summary: 'Structured multi-layer system diagrams generated directly from your codebase.',
    skill: '/system-diagram',
    prompt: 'Read our repo and generate a 4-layer architecture slide with crisp boxes.',
    previewTitle: 'Private-cloud AI stack with zero data retention.',
    previewPoints: ['Client Surface Layer', 'Local CLI Orchestrator', 'Atomic JSON Scene Graph'],
    accentBg: 'from-[#141413] to-[#3B3B38]',
  },
  {
    id: 'brand',
    name: 'Brand Guidelines',
    size: '1920 × 1080',
    summary: 'Typography specimens, color palettes, and layout rules in one live deck.',
    skill: '/brand-system',
    prompt: 'Build our 2026 brand book using sunset orange and warm stone neutrals.',
    previewTitle: 'Visual identity & type scale system.',
    previewPoints: ['Nova Neutral surfaces', 'Sunset Orange primary', 'Strict 3-step type scale'],
    accentBg: 'from-[#FF6A3D] to-[#F59E0B]',
  },
  {
    id: 'launch',
    name: 'Product Launch',
    size: '1920 × 1080',
    summary: 'Keynote-style announcement slides with full-bleed visuals and Present Mode.',
    skill: '/editorial-cover',
    prompt: 'Design a clean keynote opener for our v1.0 macOS release.',
    previewTitle: 'Introducing designr for macOS.',
    previewPoints: ['Native Rust + GPUI', 'Built-in AI CLI chat', 'Fullscreen Present Mode'],
    accentBg: 'from-[#FF5C28] to-[#E11D48]',
  },
  {
    id: 'square',
    name: 'Square Post',
    size: '1080 × 1080',
    summary: 'Balanced 1:1 visual announcements for LinkedIn, X, and changelog cards.',
    skill: '/square-promo',
    prompt: 'Generate a 1080×1080 release graphic with clean metrics and logo mark.',
    previewTitle: 'Ship visual updates in seconds.',
    previewPoints: ['1:1 square proportion', 'Drop local screenshots', 'One-click PNG export'],
    accentBg: 'from-[#EA580C] to-[#FF7A45]',
  },
];

export function InteractiveSkills() {
  const [activeId, setActiveId] = useState(PRESETS[0].id);
  const active = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0];

  return (
    <section id="formats" className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
      <div className="section-divider" />
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-[540px]">
          <h2 className="text-[34px] font-[525] leading-[1.05] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
            Start with a format that knows the job.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6B6B68]">
            Click any workflow below to preview how designr pairs format dimensions with reusable skills.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EA580C]">
          Interactive preview
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Asymmetric 12-col Split: 2x3 Clickable Cards + Sticky Live Preview */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 xl:gap-5">
          {PRESETS.map((item) => {
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group flex flex-col justify-between rounded-[28px] p-6 text-left transition-[background-color,box-shadow,transform] duration-200 ${
                  selected
                    ? 'bg-[#FFF3EE] ring-2 ring-[#FF5C28]/45'
                    : 'bg-[#F5F4F2] hover:bg-[#EFEDE9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#141413]">
                      {item.name}
                    </h3>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        selected ? 'bg-[#FF5C28]' : 'bg-black/15 group-hover:bg-black/30'
                      }`}
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-3.5 text-xs">
                  <span className="font-mono font-medium text-[#EA580C]">{item.skill}</span>
                  <span className="font-mono text-[#6B6B68] tabular-nums">{item.size}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sticky Live Preview Frame (Right 4 cols) */}
        <div className="lg:sticky lg:top-20 lg:col-span-4">
          <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(20,20,19,0.16)]">
            <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="" className="h-5 w-5 rounded-full" />
                <span className="text-xs font-semibold text-[#141413]">{active.name}</span>
              </div>
              <span className="font-mono text-[11px] text-[#6B6B68] tabular-nums">
                {active.size}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 space-y-4"
              >
                {/* Live Mini Slide Card */}
                <div
                  className={`rounded-2xl bg-gradient-to-br ${active.accentBg} p-5 text-white`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-medium backdrop-blur-xs">
                    <Sparkles className="h-2.5 w-2.5" />
                    {active.skill}
                  </span>
                  <h4 className="mt-3 text-lg font-semibold leading-[1.15] tracking-[-0.02em]">
                    {active.previewTitle}
                  </h4>
                  <ul className="mt-4 space-y-1.5">
                    {active.previewPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs text-white/90">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prompt Bubble */}
                <div className="rounded-2xl bg-[#F5F4F2] p-3.5">
                  <p className="text-[11px] font-medium text-[#6B6B68]">Prompt</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#141413]">{active.prompt}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-[#6B6B68]">
                  <span>Synced to local folder</span>
                  <span className="font-mono text-[#EA580C]">deck.designr.json</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
