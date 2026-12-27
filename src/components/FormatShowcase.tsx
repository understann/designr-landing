import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FormatKey = 'slides' | 'instagram' | 'square' | 'present';

const FORMATS: {
  key: FormatKey;
  label: string;
  size: string;
  aspectClass: string;
  maxW: string;
  dark?: boolean;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'slides',
    label: 'Slides',
    size: '1920 × 1080',
    aspectClass: 'aspect-[16/9]',
    maxW: 'max-w-[660px]',
    title: 'Widescreen decks built for clarity.',
    subtitle: 'Full 16:9 canvas with crisp grids, vector shapes, and live AI edits.',
  },
  {
    key: 'instagram',
    label: 'Instagram Post',
    size: '1080 × 1350',
    aspectClass: 'aspect-[4/5]',
    maxW: 'max-w-[330px]',
    title: 'Portrait carousels ready to publish.',
    subtitle: '4:5 vertical framing with arch photos and bold editorial type.',
  },
  {
    key: 'square',
    label: 'Square',
    size: '1080 × 1080',
    aspectClass: 'aspect-square',
    maxW: 'max-w-[390px]',
    title: 'Balanced 1:1 launch visuals.',
    subtitle: 'Drop product screenshots or generate custom layouts in seconds.',
  },
  {
    key: 'present',
    label: 'Present Mode',
    size: 'Fullscreen · ⌘Enter',
    aspectClass: 'aspect-[16/9]',
    maxW: 'max-w-[700px]',
    dark: true,
    title: 'Distraction-free fullscreen playback.',
    subtitle: 'Step through slides smoothly with keyboard navigation and zero chrome.',
  },
];

export function FormatShowcase() {
  const [selected, setSelected] = useState<FormatKey>('slides');
  const active = FORMATS.find((f) => f.key === selected) ?? FORMATS[0];

  return (
    <div className="mt-16 sm:mt-20">
      <div className="overflow-hidden rounded-[24px] border border-black/[0.07] bg-[#F5F4F2] p-5 sm:p-8">
        {/* Segmented Format Control */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Canvas format preview"
            className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]"
          >
            {FORMATS.map((fmt) => {
              const isSelected = fmt.key === selected;
              return (
                <button
                  key={fmt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(fmt.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-[background-color,color] duration-150 sm:text-sm ${
                    isSelected
                      ? 'bg-[#FF5C28] text-white'
                      : 'text-[#6B6B68] hover:text-[#141413]'
                  }`}
                >
                  {fmt.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#6B6B68] tabular-nums">{active.size}</span>
        </div>

        {/* Animated Preview Stage */}
        <div className="mt-6 flex min-h-[340px] items-center justify-center sm:min-h-[430px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.key}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`w-full ${active.maxW} ${active.aspectClass} flex flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-[0_20px_50px_-22px_rgba(20,20,19,0.2)] sm:p-8 ${
                active.dark
                  ? 'border-white/10 bg-[#141413] text-white'
                  : 'border-black/[0.08] bg-white text-[#141413]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src="/logo.png" alt="" className="h-5 w-5 rounded-full" />
                  <span
                    className={`text-xs font-medium ${
                      active.dark ? 'text-white/75' : 'text-[#6B6B68]'
                    }`}
                  >
                    designr · {active.label}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#FF5C28]">{active.size}</span>
              </div>

              <div className="my-auto py-4">
                <h3 className="text-2xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-3xl">
                  {active.title}
                </h3>
                <p
                  className={`mt-2.5 max-w-[44ch] text-sm leading-relaxed ${
                    active.dark ? 'text-white/70' : 'text-[#6B6B68]'
                  }`}
                >
                  {active.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className={`h-14 rounded-xl ${
                    active.dark
                      ? 'bg-gradient-to-br from-[#FF5C28] to-[#FF8A4C]'
                      : 'bg-[#FFF3EE]'
                  }`}
                />
                <div
                  className={`h-14 rounded-xl ${
                    active.dark ? 'bg-white/10' : 'bg-[#F5F4F2]'
                  }`}
                />
                <div
                  className={`h-14 rounded-xl ${
                    active.dark ? 'bg-white/10' : 'bg-[#F5F4F2]'
                  }`}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
