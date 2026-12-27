import { Download, Github } from 'lucide-react';
import { SITE_CONFIG } from './config';
import { Navbar } from './components/Navbar';
import { HeroMockup } from './components/HeroMockup';
import { ElementWave } from './components/ElementWave';
import { FormatShowcase } from './components/FormatShowcase';
import { FeatureBento } from './components/FeatureBento';
import { WorkflowCards } from './components/WorkflowCards';
import { InteractiveSkills } from './components/InteractiveSkills';
import { LocalFirstSection } from './components/LocalFirstSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#141413]">
      <Navbar />

      <main className="pt-24 sm:pt-28">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-6 pb-8 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:pb-12">
            {/* Left: Display H1 + CTA Pair */}
            <div className="lg:col-span-7">
              <h1 className="text-[44px] font-[525] leading-[1.02] tracking-[-0.025em] text-balance text-[#141413] sm:text-[60px] lg:text-[68px]">
                Design slides with AI, refine by hand.
              </h1>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.dmgDownloadUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FF5C28] px-5 text-sm font-medium tracking-[-0.01em] text-white shadow-xs transition-colors duration-150 hover:bg-[#EA580C]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download for macOS (.dmg)</span>
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium tracking-[-0.01em] text-[#141413] ring-1 ring-inset ring-black/[0.12] transition-colors duration-150 hover:bg-black/[0.04]"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </div>

            {/* Right: Split-Contrast Lead Copy */}
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
              <p className="text-[17px] leading-[1.5] text-[#6B6B68] sm:text-[18px]">
                <span className="font-medium text-[#141413]">
                  designr pairs your local AI CLI with a native Mac canvas,
                </span>{' '}
                so agents draft full decks in plain JSON while you fine-tune every layout, frame, and word directly.
              </p>
            </div>
          </div>

          {/* Animated Self-Playing designr Studio Window */}
          <HeroMockup />
        </section>

        {/* Section 1: Co-create Intro + Staggered Visual Wave */}
        <section className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
          <div className="section-divider" />
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="text-[36px] font-[525] leading-[1.05] tracking-[-0.02em] text-[#141413] sm:text-[52px]">
                Co-create with AI like a creative director.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#6B6B68] lg:col-span-4 lg:col-start-9">
              <p>
                <span className="font-medium text-[#141413]">
                  Skip fragile web slide generators.
                </span>{' '}
                Prompt Antigravity, Claude Code, or Codex to draft entire decks in your local folder.
              </p>
              <p>
                Every change streams straight onto a 120fps GPUI canvas where you stay in complete control.
              </p>
            </div>
          </div>

          <ElementWave />
          <FormatShowcase />
        </section>

        {/* Section 3: 2x3 Feature Bento Grid */}
        <FeatureBento />

        {/* Section 4: 3 Horizontal Workflow Before/After Cards */}
        <WorkflowCards />

        {/* Section 5: Interactive Formats & Skills + Sticky Live Preview */}
        <InteractiveSkills />

        {/* Section 6: 3-Column Local-First & Rust Speed */}
        <LocalFirstSection />
      </main>

      {/* Sections 7, 8 & Footer */}
      <Footer />
    </div>
  );
}
