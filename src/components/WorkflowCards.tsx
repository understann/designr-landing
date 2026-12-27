import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface WorkflowCase {
  area: string;
  headline: string;
  description: string;
  beforeLabel: string;
  afterValue: string;
  afterNote: string;
  panelTitle: string;
  rows: { title: string; status: string; highlight?: boolean }[];
  toastTitle: string;
  toastBody: string;
}

const CASES: WorkflowCase[] = [
  {
    area: 'Executive Decks',
    headline: 'Go from raw outline to board-ready slides in one sitting.',
    description:
      'Give your AI CLI a rough markdown brief. designr builds the full storyline, layouts, and typography in seconds, then lets you nudge any frame directly.',
    beforeLabel: '4 hours manually aligning slides',
    afterValue: 'Under 3 minutes',
    afterNote: 'AI draft + human polish in one canvas',
    panelTitle: 'Series A Strategy Deck · 12 slides',
    rows: [
      { title: '01 · Executive Summary', status: 'Polished', highlight: true },
      { title: '02 · Market Sizing Bento', status: 'Synced' },
      { title: '03 · Architecture Diagram', status: 'Synced' },
      { title: '04 · 18-Month Roadmap', status: 'PDF ready', highlight: true },
    ],
    toastTitle: 'deck.designr.json synced',
    toastBody: '12 slides validated · exported to deck.pdf',
  },
  {
    area: 'Social & Launch',
    headline: 'Ship 16:9 decks, 4:5 carousels, and 1:1 posts from one studio.',
    description:
      'Create custom pixel canvases for every channel. Drag local screenshots into rounded frames and export crisp PNG sets straight to your launch folder.',
    beforeLabel: 'Rebuilding graphics across 3 tools',
    afterValue: 'One local studio',
    afterNote: 'Slides, Instagram 4:5, Square & Custom px',
    panelTitle: 'Launch Assets · Multi-format',
    rows: [
      { title: 'Keynote Deck (1920 × 1080)', status: '16:9', highlight: true },
      { title: 'Instagram Carousel (1080 × 1350)', status: '4:5' },
      { title: 'Feature Card (1080 × 1080)', status: '1:1' },
      { title: 'OG Social Banner (1200 × 630)', status: 'Custom', highlight: true },
    ],
    toastTitle: '4 formats exported',
    toastBody: 'Saved crisp PNGs to ./exports/launch/',
  },
  {
    area: 'Brand Systems',
    headline: 'Lock in your typography and colors once with SKILL.md.',
    description:
      'Store your brand palette, layout grid, and tone in a local skill file. Every new slide your agent generates follows your visual system automatically.',
    beforeLabel: 'Repeating style rules every prompt',
    afterValue: '100% on-brand',
    afterNote: 'Automatic SKILL.md context injection',
    panelTitle: 'Active Brand Skill · /brand-guideline',
    rows: [
      { title: 'Palette · Nova Neutral + Sunset Orange', status: 'Enforced', highlight: true },
      { title: 'Type Scale · Display 72px / Body 24px', status: 'Enforced' },
      { title: 'Outer Margins · 96px safe zone', status: 'Checked' },
      { title: 'JSON Schema · Unique IDs & bounds', status: 'Valid', highlight: true },
    ],
    toastTitle: 'Brand check passed',
    toastBody: 'All 8 slides match ~/.designr/skills rules',
  },
];

export function WorkflowCards() {
  return (
    <section id="workflows" className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
      <div className="section-divider" />
      <div className="mt-6 max-w-[560px]">
        <h2 className="text-[34px] font-[525] leading-[1.05] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
          From raw prompt to finished deck.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#6B6B68]">
          Keep your files local, let agents do the heavy layout lifting, and step in with your mouse whenever a detail matters.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-5 xl:gap-6">
        {CASES.map((item, idx) => (
          <motion.div
            key={item.area}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="grid overflow-hidden rounded-[28px] bg-[#F5F4F2] lg:grid-cols-12"
          >
            {/* Left Half */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold text-[#EA580C]">{item.area}</p>
                <h3 className="mt-2.5 text-2xl font-[525] leading-[1.12] tracking-[-0.02em] text-[#141413] sm:text-[28px]">
                  {item.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B6B68] sm:text-base">
                  {item.description}
                </p>
              </div>

              {/* Before / After Comparison */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-black/[0.08] pt-5">
                <div>
                  <p className="text-xs font-medium text-[#6B6B68]">Before</p>
                  <p className="mt-1 text-sm font-medium text-[#6B6B68]">{item.beforeLabel}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#EA580C]">With designr</p>
                  <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#141413]">
                    {item.afterValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6B68]">{item.afterNote}</p>
                </div>
              </div>
            </div>

            {/* Right Half: Bleed-right white UI card + floating toast */}
            <div className="relative flex items-center p-6 pt-0 sm:p-8 lg:col-span-6 lg:py-8 lg:pl-4 lg:pr-0">
              <div className="w-full rounded-2xl border border-black/[0.07] bg-white p-5 sm:pb-16 shadow-xs lg:rounded-r-none lg:border-r-0">
                <p className="text-xs font-semibold text-[#141413]">{item.panelTitle}</p>
                <div className="mt-3.5 space-y-2.5">
                  {item.rows.map((r) => (
                    <div
                      key={r.title}
                      className="flex items-center justify-between rounded-xl bg-[#F5F4F2]/75 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-medium text-[#141413]">{r.title}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          r.highlight
                            ? 'bg-[#FFF3EE] text-[#EA580C]'
                            : 'bg-white text-[#6B6B68]'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Elevated Floating Toast */}
              <div className="absolute bottom-4 right-4 hidden max-w-[260px] items-start gap-2.5 rounded-2xl border border-black/[0.08] bg-[#141413] p-3.5 text-white shadow-lg sm:flex">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C28]">
                  {idx === 2 ? (
                    <Check className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-white" />
                  )}
                </span>
                <div>
                  <p className="text-xs font-semibold">{item.toastTitle}</p>
                  <p className="mt-0.5 text-[11px] text-white/70">{item.toastBody}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
