import { motion } from 'framer-motion';
import {
  Check,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Play,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: (i % 2) * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function FeatureBento() {
  return (
    <section id="features" className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
      <div className="section-divider" />
      <div className="mt-6 max-w-[540px]">
        <h2 className="text-[34px] font-[525] leading-[1.05] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
          Everything you want in a design studio.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#6B6B68]">
          Pair autonomous AI slide generation with crisp direct manipulation, local assets, and instant export.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:gap-6">
        {/* Card 1: Bring your own AI CLI */}
        <motion.article
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Bring your own AI CLI
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Switch between Antigravity, Claude Code, Codex, or zsh in one click with live streaming tool steps.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#FF5C28]" />
                <span className="text-xs font-semibold text-[#141413]">Connected Providers</span>
              </div>
              <span className="font-mono text-[11px] text-[#6B6B68]">stream-json</span>
            </div>
            <div className="mt-3 space-y-2">
              {[
                { name: 'Antigravity (agy)', model: 'Gemini Neon Medium', active: true },
                { name: 'Claude Code', model: 'Claude Sonnet 4.6', active: false },
                { name: 'Codex CLI', model: 'o4-mini', active: false },
              ].map((p) => (
                <div
                  key={p.name}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    p.active
                      ? 'bg-[#FFF3EE] text-[#141413] ring-1 ring-[#FF5C28]/25'
                      : 'bg-[#F5F4F2]/70 text-[#6B6B68]'
                  }`}
                >
                  <span className="font-medium text-[#141413]">{p.name}</span>
                  <span className={p.active ? 'font-medium text-[#EA580C]' : ''}>{p.model}</span>
                </div>
              ))}
            </div>
          </figure>
        </motion.article>

        {/* Card 2: Direct canvas editing, zero lag */}
        <motion.article
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Direct canvas editing, zero lag
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Drag, resize, retype, and recolor any element right on the Metal-accelerated canvas while the contextual toolbar adapts.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between rounded-xl bg-[#F5F4F2] px-3 py-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="h-4 w-4 rounded-full bg-[#FF5C28] ring-2 ring-white" />
                <span className="font-medium text-[#141413]">Plus Jakarta</span>
                <span className="font-mono text-[#6B6B68]">48</span>
              </div>
              <span className="text-[11px] font-medium text-[#EA580C]">Editing text</span>
            </div>
            <div className="relative mt-4 rounded-xl border border-dashed border-[#FF5C28]/60 bg-[#FFF3EE]/45 p-4">
              <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#FF5C28] bg-white" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#FF5C28] bg-white" />
              <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-full border-2 border-[#FF5C28] bg-white" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-[#FF5C28] bg-white" />
              <p className="text-lg font-semibold tracking-[-0.02em] text-[#141413]">
                Human taste, machine speed.
              </p>
              <div className="mt-3 flex items-end gap-1.5 h-8">
                {[45, 78, 62, 95, 70, 88].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%`, animationDelay: `${i * 0.25}s` }}
                    className="w-4 rounded-t-md bg-[#FF5C28]/75 animate-bar-grow"
                  />
                ))}
              </div>
            </div>
          </figure>
        </motion.article>

        {/* Card 3: Drop local images into Canva-style frames */}
        <motion.article
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Drop local images into frames
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Browse any local folder or drag photos from Finder straight into arch, circle, squircle, and rounded frames.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#6B6B68]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#141413]">
                <FolderOpen className="h-3.5 w-3.5 text-[#FF5C28]" />
                ~/Pictures/Launch
              </span>
              <span>4 masks</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              <div className="flex aspect-[3/4] items-center justify-center rounded-t-full rounded-b-lg bg-gradient-to-b from-[#FF5C28] to-[#FF9B62] text-white">
                <ImageIcon className="h-4 w-4 opacity-90" />
              </div>
              <div className="flex aspect-square self-center items-center justify-center rounded-full bg-[#141413] text-white">
                <Layers className="h-4 w-4 text-[#FF8A4C]" />
              </div>
              <div className="flex aspect-[3/4] items-center justify-center rounded-2xl bg-[#FFF3EE] ring-1 ring-[#FF5C28]/25 text-[#EA580C]">
                <ImageIcon className="h-4 w-4" />
              </div>
              <div className="flex aspect-square self-center items-center justify-center rounded-[22px] bg-[#F5F4F2] text-[#141413]">
                <ImageIcon className="h-4 w-4" />
              </div>
            </div>
          </figure>
        </motion.article>

        {/* Card 4: Skills & plugins that know your brand */}
        <motion.article
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Skills that know your brand
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Type <span className="font-mono text-[#141413]">/</span> in chat to attach reusable <span className="font-mono text-[#141413]">SKILL.md</span> design systems from your project or global skills folder.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 rounded-xl bg-[#FFF3EE] px-3 py-2 text-xs font-medium text-[#EA580C]">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="font-mono">/brand-deck-guideline</span>
            </div>
            <div className="mt-3 space-y-2">
              {[
                { cmd: '/editorial-cover', src: 'Built-in' },
                { cmd: '/bento-grid', src: 'Built-in' },
                { cmd: '/company-theme', src: '~/.designr/skills' },
              ].map((sk) => (
                <div
                  key={sk.cmd}
                  className="flex items-center justify-between rounded-xl border border-black/[0.05] px-3 py-2 text-xs"
                >
                  <span className="font-mono font-medium text-[#141413]">{sk.cmd}</span>
                  <span className="text-[11px] text-[#6B6B68]">{sk.src}</span>
                </div>
              ))}
            </div>
          </figure>
        </motion.article>

        {/* Card 5: Permission modes you control */}
        <motion.article
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Permission modes you control
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Draft safely in Plan mode, approve edits step by step, or switch to Turbo for hands-free multi-slide builds.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Plan', desc: 'Read-only layout plan', active: false },
                { name: 'Edit', desc: 'Approve file writes', active: false },
                { name: 'Auto', desc: 'Safe workspace edits', active: false },
                { name: 'Turbo', desc: 'Auto-approve all tools', active: true },
              ].map((m) => (
                <div
                  key={m.name}
                  className={`rounded-xl p-3 text-left ${
                    m.active
                      ? 'bg-[#FFF3EE] ring-1 ring-[#FF5C28]/35'
                      : 'bg-[#F5F4F2]/75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#141413]">{m.name}</span>
                    {m.active && <Shield className="h-3.5 w-3.5 text-[#FF5C28]" />}
                  </div>
                  <p className="mt-1 text-[11px] text-[#6B6B68]">{m.desc}</p>
                </div>
              ))}
            </div>
          </figure>
        </motion.article>

        {/* Card 6: Export PNG, PDF, or Present live */}
        <motion.article
          custom={5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={cardVariants}
          className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F2] p-6 sm:p-7"
        >
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#141413]">
              Export crisp PNG, PDF, or present live
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
              Render pixel-accurate slide PNGs, compile a multi-page PDF deck, or launch fullscreen Present Mode in one shortcut.
            </p>
          </div>
          <figure className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
            <div className="space-y-2">
              {[
                { icon: FileText, title: 'Export PDF Deck', sub: 'Vector-sharp multi-page PDF' },
                { icon: ImageIcon, title: 'Export Slide PNGs', sub: 'High-DPI local folder export' },
                { icon: Play, title: 'Present Fullscreen', sub: 'Keyboard navigation · ⌘Enter' },
              ].map((row, idx) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 bg-[#F5F4F2]/60"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        idx === 0 ? 'bg-[#FF5C28] text-white' : 'bg-white text-[#141413]'
                      }`}
                    >
                      <row.icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#141413]">{row.title}</p>
                      <p className="text-[11px] text-[#6B6B68]">{row.sub}</p>
                    </div>
                  </div>
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                </div>
              ))}
            </div>
          </figure>
        </motion.article>
      </div>
    </section>
  );
}
