import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Image as ImageIcon,
  Layers,
  Play,
  Plus,
  Settings,
  Shield,
  Sparkles,
  Type,
  ArrowUp,
} from 'lucide-react';

interface DemoPhase {
  id: number;
  slideIndex: number;
  prompt: string;
  skill?: string;
  steps: { label: string; done: boolean }[];
  reply: string;
}

const DEMO_PHASES: DemoPhase[] = [
  {
    id: 0,
    slideIndex: 0,
    skill: '/editorial-cover',
    prompt: 'Turn slide 1 into a bold sunset-orange launch cover with an arch image frame.',
    steps: [
      { label: 'Read file · deck.designr.json', done: true },
      { label: 'Write file · deck.designr.json', done: true },
    ],
    reply:
      'Updated Slide 1 with crisp editorial hierarchy, generous margins, and a warm arch visual frame. Ready for your touch-ups.',
  },
  {
    id: 1,
    slideIndex: 1,
    skill: '/bento-grid',
    prompt: 'Build a 3-card metrics bento on slide 2 highlighting local speed and CLI sync.',
    steps: [
      { label: 'Read file · deck.designr.json', done: true },
      { label: 'Write file · deck.designr.json', done: true },
    ],
    reply:
      'Added a balanced 3-pillar bento grid on Slide 2 with tabular metrics and hot-reloaded the canvas.',
  },
  {
    id: 2,
    slideIndex: 2,
    skill: '/brand-system',
    prompt: 'Draft a clean architecture slide for local JSON co-editing on slide 3.',
    steps: [
      { label: 'Read file · deck.designr.json', done: true },
      { label: 'Write file · deck.designr.json', done: true },
    ],
    reply:
      'Laid out the 3-layer local architecture diagram on Slide 3. Click any node on the canvas to nudge or restyle.',
  },
];

export function HeroMockup() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [stage, setStage] = useState<'typing' | 'running' | 'done'>('done');
  const [paused, setPaused] = useState(false);

  const phase = DEMO_PHASES[phaseIdx];

  useEffect(() => {
    if (paused) return;
    let timer: ReturnType<typeof setTimeout>;

    if (stage === 'typing') {
      if (typedLen < phase.prompt.length) {
        timer = setTimeout(() => setTypedLen((n) => n + 2), 24);
      } else {
        timer = setTimeout(() => setStage('running'), 350);
      }
    } else if (stage === 'running') {
      timer = setTimeout(() => setStage('done'), 900);
    } else {
      timer = setTimeout(() => {
        setPhaseIdx((prev) => (prev + 1) % DEMO_PHASES.length);
        setTypedLen(0);
        setStage('typing');
      }, 3600);
    }

    return () => clearTimeout(timer);
  }, [stage, typedLen, phase.prompt.length, paused]);

  const jumpToPhase = (idx: number) => {
    setPaused(true);
    setPhaseIdx(idx);
    setTypedLen(DEMO_PHASES[idx].prompt.length);
    setStage('done');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[24px] border border-black/[0.08] bg-white shadow-[0_24px_70px_-24px_rgba(20,20,19,0.16),0_4px_16px_-4px_rgba(20,20,19,0.06)]"
    >
      {/* Top Window Chrome */}
      <div className="flex h-12 items-center justify-between border-b border-black/[0.07] bg-white px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="h-3.5 w-px bg-black/[0.08]" />
          <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#141413]">
            Q3 Product Launch
          </span>
          <span className="hidden text-xs text-[#6B6B68] sm:inline">deck.designr.json</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-[#FF5C28]/35 bg-[#FFF3EE] px-2.5 py-1 text-xs font-medium text-[#EA580C] sm:inline-flex">
            <Sparkles className="h-3 w-3" />
            Ask AI
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-black/[0.1] px-2.5 py-1 text-xs font-medium text-[#141413] md:inline-flex">
            <Play className="h-3 w-3 fill-current" />
            Present
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#141413] px-3 py-1 text-xs font-medium text-white">
            Share
            <ChevronDown className="h-3 w-3 opacity-80" />
          </span>
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="grid min-h-[480px] grid-cols-1 lg:min-h-[560px] lg:grid-cols-[58px_1fr_320px]">
        {/* Left White Tool Rail */}
        <div className="hidden flex-col items-center justify-between border-r border-black/[0.07] bg-white py-3.5 lg:flex">
          <div className="flex flex-col items-center gap-3">
            {[
              { icon: Layers, label: 'Element', active: true },
              { icon: Type, label: 'Text', active: false },
              { icon: ImageIcon, label: 'Image', active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex w-11 flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium ${
                  item.active
                    ? 'bg-[#FFF3EE] text-[#EA580C]'
                    : 'text-[#6B6B68]'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="flex w-11 flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium text-[#6B6B68]">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </div>
        </div>

        {/* Center Canvas + Bottom Slide Rail */}
        <div className="flex flex-col justify-between bg-[#F5F4F2] p-4 sm:p-6">
          {/* Active Slide Stage */}
          <div className="mx-auto flex w-full max-w-[680px] flex-1 items-center justify-center">
            <div className="relative min-h-[260px] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_14px_40px_-18px_rgba(20,20,19,0.18)]">
              <AnimatePresence mode="wait">
                {phase.slideIndex === 0 && (
                  <motion.div
                    key="slide-0"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-full grid-cols-12 items-center gap-3 p-4 sm:gap-4 sm:p-8"
                  >
                    <div className="col-span-7 flex flex-col justify-center">
                      <p className="text-[11px] font-medium text-[#EA580C] sm:text-xs">Q3 2026 Launch</p>
                      <div className="relative mt-1.5 inline-block rounded-lg border border-[#FF5C28]/50 bg-[#FFF3EE]/40 p-1.5 sm:mt-2 sm:p-2">
                        {/* Selection corner handles */}
                        <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full border border-[#FF5C28] bg-white" />
                        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border border-[#FF5C28] bg-white" />
                        <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full border border-[#FF5C28] bg-white" />
                        <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full border border-[#FF5C28] bg-white" />
                        <h3 className="text-base font-semibold leading-[1.1] tracking-[-0.02em] text-[#141413] sm:text-3xl">
                          Craft slides at the speed of thought.
                        </h3>
                      </div>
                      <p className="mt-2.5 max-w-[260px] text-[11px] leading-relaxed text-[#6B6B68] sm:mt-3 sm:text-sm">
                        Local-first JSON canvas co-edited by your favorite AI CLI and human hands.
                      </p>
                    </div>
                    <div className="col-span-5 flex h-full items-center justify-center">
                      <div className="relative h-[86%] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-gradient-to-br from-[#FF6A3D] via-[#FF8A4C] to-[#FFB36B] p-4 shadow-inner">
                        <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/90 p-2.5 backdrop-blur-xs">
                          <div className="h-1.5 w-12 rounded-full bg-[#FF5C28]" />
                          <div className="mt-1.5 h-1.5 w-20 rounded-full bg-black/15" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase.slideIndex === 1 && (
                  <motion.div
                    key="slide-1"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-4 p-4 sm:p-8"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#EA580C] sm:text-xs">Why native matters</p>
                      <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#141413] sm:text-2xl">
                        Built for instant human and agent edits.
                      </h3>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      <div className="rounded-xl bg-[#F5F4F2] p-2.5 sm:p-3.5">
                        <p className="text-base font-semibold tabular-nums text-[#141413] sm:text-3xl">
                          120fps
                        </p>
                        <p className="mt-1 text-[10px] text-[#6B6B68] sm:text-[11px]">Rust + GPUI</p>
                      </div>
                      <div className="rounded-xl bg-[#FFF3EE] p-2.5 ring-1 ring-[#FF5C28]/25 sm:p-3.5">
                        <p className="text-base font-semibold tabular-nums text-[#EA580C] sm:text-3xl">
                          Any CLI
                        </p>
                        <p className="mt-1 text-[10px] text-[#6B6B68] sm:text-[11px]">agy · claude</p>
                      </div>
                      <div className="rounded-xl bg-[#141413] p-2.5 text-white sm:p-3.5">
                        <p className="text-base font-semibold tabular-nums sm:text-3xl">100%</p>
                        <p className="mt-1 text-[10px] text-white/70 sm:text-[11px]">Local JSON</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase.slideIndex === 2 && (
                  <motion.div
                    key="slide-2"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-3 bg-[#141413] p-4 text-white sm:p-8"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#FF8A4C] sm:text-xs">Local architecture</p>
                      <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] sm:text-2xl">
                        One folder. Live hot-reload.
                      </h3>
                    </div>
                    <div className="flex flex-col gap-2">
                      {[
                        { layer: 'AI Agent CLI', detail: 'agy · claude · codex writes JSON' },
                        { layer: 'deck.designr.json', detail: 'Atomic watcher syncs in <16ms' },
                        { layer: 'GPUI Canvas', detail: 'Drag, text, frames & PDF export' },
                      ].map((row, idx) => (
                        <div
                          key={row.layer}
                          className="flex flex-col gap-0.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-3.5 sm:py-2.5"
                        >
                          <span className="text-xs font-medium text-white shrink-0">{row.layer}</span>
                          <span
                            className={`text-[11px] ${
                              idx === 1 ? 'font-mono text-[#FF8A4C]' : 'text-white/65'
                            }`}
                          >
                            {row.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Miniature Slide Strip */}
          <div className="mt-5 flex items-center justify-center gap-2.5">
            {DEMO_PHASES.map((p, idx) => {
              const active = phaseIdx === idx;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToPhase(idx)}
                  aria-label={`Preview slide ${idx + 1}`}
                  className={`group relative h-12 w-20 overflow-hidden rounded-lg border bg-white p-1.5 text-left transition-[border-color,transform] duration-150 ${
                    active
                      ? 'border-[#FF5C28] ring-2 ring-[#FF5C28]/25'
                      : 'border-black/[0.1] hover:border-black/25'
                  }`}
                >
                  <div
                    className={`h-full w-full rounded-xs ${
                      idx === 2
                        ? 'bg-[#141413]'
                        : idx === 1
                          ? 'bg-[#F5F4F2]'
                          : 'bg-gradient-to-r from-white via-white to-[#FF8A4C]/40'
                    }`}
                  />
                  <span
                    className={`absolute bottom-1 left-1 rounded px-1 text-[9px] font-semibold ${
                      active ? 'bg-[#FF5C28] text-white' : 'bg-black/60 text-white'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Native AI Chat Panel */}
        <div className="flex flex-col justify-between border-t border-black/[0.07] bg-white p-4 lg:border-l lg:border-t-0">
          <div className="space-y-3">
            {/* User Bubble */}
            <div className="ml-auto max-w-[92%] rounded-2xl bg-[#F5F4F2] px-3.5 py-2.5 text-left">
              {phase.skill && (
                <span className="mb-1 inline-block rounded-md bg-[#FFF3EE] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#EA580C]">
                  {phase.skill}
                </span>
              )}
              <p className="text-xs leading-relaxed text-[#141413]">
                {stage === 'typing'
                  ? phase.prompt.slice(0, typedLen)
                  : phase.prompt}
                {stage === 'typing' && (
                  <span className="ml-0.5 inline-block h-3 w-0.5 bg-[#FF5C28] align-middle animate-cursor-blink" />
                )}
              </p>
            </div>

            {/* Streaming Tool Pills */}
            {stage !== 'typing' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-1.5"
              >
                {phase.steps.map((step, i) => {
                  const finished = stage === 'done' || i === 0;
                  return (
                    <span
                      key={step.label}
                      className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#F5F4F2] px-2.5 py-1 text-[11px] font-medium text-[#141413]"
                    >
                      {finished ? (
                        <Check className="h-3 w-3 text-[#16A34A]" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-[#FF5C28]" />
                      )}
                      <span className="truncate max-w-[200px]">{step.label}</span>
                    </span>
                  );
                })}
              </motion.div>
            )}

            {/* Assistant Reply */}
            {stage === 'done' && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs leading-relaxed text-[#141413]"
              >
                {phase.reply}
              </motion.p>
            )}
          </div>

          {/* Bottom Composer Box */}
          <div className="mt-4 rounded-2xl border border-black/[0.1] bg-white p-2.5 shadow-xs">
            <div className="min-h-[34px] text-xs text-[#6B6B68]">
              {stage === 'running' ? (
                <span className="inline-flex items-center gap-1.5 text-[#EA580C]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF5C28] animate-pulse-ring" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5C28]" />
                  </span>
                  Updating slide {phase.slideIndex + 1}...
                </span>
              ) : (
                'Ask AI or type / for skills...'
              )}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-black/[0.06] pt-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5F4F2] text-[#6B6B68]">
                  <Plus className="h-3.5 w-3.5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-[#141413]">
                  <Sparkles className="h-3 w-3 text-[#FF5C28]" />
                  Gemini Neon
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3EE] px-2 py-0.5 text-[10px] font-medium text-[#EA580C]">
                  <Shield className="h-2.5 w-2.5" />
                  Turbo
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5C28] text-white">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
