import { motion } from 'framer-motion';
import { Cpu, FolderTree, Gauge, ShieldCheck } from 'lucide-react';

export function LocalFirstSection() {
  return (
    <section id="local-first" className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
      <div className="section-divider" />
      <div className="mt-6 max-w-[540px]">
        <h2 className="text-[34px] font-[525] leading-[1.05] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
          Your files, your machine, your models.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#6B6B68]">
          No proprietary cloud lock-in or heavy browser wrapper. Every deck is a clean local folder you can version with Git.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3 xl:gap-6">
        {/* Card 1: Plain JSON on your disk */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 pb-0 sm:p-7 sm:pb-0"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Plain JSON on your disk
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Every slide, shape, and local asset lives in a transparent folder ready for Git commits and any CLI agent.
            </p>
          </div>
          <div className="mt-8 rounded-t-2xl border border-b-0 border-black/[0.07] bg-white p-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#141413] font-medium">
              <FolderTree className="h-3.5 w-3.5 text-[#FF5C28]" />
              <span>~/Documents/designr/launch/</span>
            </div>
            <div className="mt-3 space-y-2 border-l border-black/[0.08] pl-3.5 text-[11px] text-[#6B6B68]">
              <p className="font-medium text-[#141413]">deck.designr.json</p>
              <p>assets/hero-photo.png</p>
              <p>.designr/AGENT.md</p>
              <p>.designr/skills/brand/SKILL.md</p>
            </div>
            <div className="mt-4 rounded-xl bg-[#FFF3EE] px-3 py-2 font-sans text-[11px] font-medium text-[#EA580C]">
              Hot-reloads automatically on save
            </div>
          </div>
        </motion.div>

        {/* Card 2: Native Rust + GPUI speed */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 pb-0 sm:p-7 sm:pb-0"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Native Rust + GPUI speed
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              GPU-accelerated rendering built for Apple Silicon with crisp macOS typography and zero Electron overhead.
            </p>
          </div>
          <div className="mt-8 rounded-t-2xl border border-b-0 border-black/[0.07] bg-white p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#141413]">
                <Cpu className="h-3.5 w-3.5 text-[#FF5C28]" />
                Metal Renderer
              </span>
              <span className="font-mono text-[11px] text-[#EA580C]">120fps</span>
            </div>
            <div className="mt-3.5 space-y-2.5">
              {[
                { label: 'Canvas pan & drag', val: '< 8 ms' },
                { label: 'JSON hot-reload', val: 'Atomic' },
                { label: 'App footprint', val: 'Native macOS' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl bg-[#F5F4F2]/80 px-3 py-2 text-xs"
                >
                  <span className="text-[#6B6B68]">{row.label}</span>
                  <span className="font-mono font-medium text-[#141413] tabular-nums">
                    {row.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 3: Live usage & permission guardrails */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 pb-0 sm:p-7 sm:pb-0"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Live usage &amp; guardrails
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Track your remaining model quota right inside Settings and control exactly what tools your agent can run.
            </p>
          </div>
          <div className="mt-8 rounded-t-2xl border border-b-0 border-black/[0.07] bg-white p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#141413]">
                <Gauge className="h-3.5 w-3.5 text-[#FF5C28]" />
                Model Credit Left
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
                <ShieldCheck className="h-3 w-3" />
                Local auth
              </span>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#141413]">Gemini 3 / Neon</span>
                  <span className="font-mono text-[#EA580C] tabular-nums">92% left</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F4F2]">
                  <div className="h-full w-[92%] rounded-full bg-[#FF5C28]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#141413]">Claude &amp; GPT</span>
                  <span className="font-mono text-[#141413] tabular-nums">78% left</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F4F2]">
                  <div className="h-full w-[78%] rounded-full bg-[#141413]" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
