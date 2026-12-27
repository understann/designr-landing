import { Download, Github, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export function Footer() {
  return (
    <>
      {/* Section 7: Open-Source & CLI Utility Strip */}
      <section className="mx-auto mt-20 max-w-[1200px] px-6 sm:mt-24 sm:px-8">
        <div className="section-divider" />
        <div className="flex flex-col items-start justify-between gap-4 border-b border-black/[0.08] py-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF3EE] text-[#EA580C]">
              <Terminal className="h-4 w-4" />
            </span>
            <p className="text-sm font-medium text-[#141413]">
              Built for {SITE_CONFIG.platform} with bundled{' '}
              <span className="font-mono text-[#EA580C]">designr-cli</span> for headless inspect, validate, and PDF export.
            </p>
          </div>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-[#141413] ring-1 ring-inset ring-black/[0.12] transition-colors duration-150 hover:bg-black/[0.04]"
          >
            <Github className="h-4 w-4" />
            <span>Explore source</span>
          </a>
        </div>
      </section>

      {/* Section 8: Closing Split CTA */}
      <section className="mx-auto mt-24 max-w-[1200px] px-6 sm:mt-32 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[36px] font-[525] leading-[1.04] tracking-[-0.02em] text-[#141413] sm:text-[52px]">
              Download designr for Mac, or build from source.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#6B6B68]">
              Start designing with your favorite AI CLI and a native Rust canvas in under a minute.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={SITE_CONFIG.dmgDownloadUrl}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FF5C28] px-5 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#EA580C]"
            >
              <Download className="h-4 w-4" />
              <span>Download .dmg</span>
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#141413] ring-1 ring-inset ring-black/[0.12] transition-colors duration-150 hover:bg-black/[0.04]"
            >
              <Github className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-20 max-w-[1200px] px-6 pb-12 sm:mt-24 sm:px-8">
        <div className="section-divider" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 lg:border-r lg:border-black/[0.08] lg:pr-8">
            <a href="#" className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#141413]">
              <img src="/logo.png" alt="designr" className="h-7 w-7 rounded-full object-cover" />
              <span>{SITE_CONFIG.appName}</span>
            </a>
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-[#6B6B68]">
              Native macOS slide and visual content studio for human and AI CLI co-editing.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.dmgDownloadUrl}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FF5C28] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#EA580C]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download .dmg</span>
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-medium text-[#141413] ring-1 ring-inset ring-black/[0.12] transition-colors duration-150 hover:bg-black/[0.04]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-4">
            <div>
              <h3 className="text-xs font-semibold text-[#141413]">Product</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#6B6B68]">
                <li>
                  <a href="#features" className="transition-colors hover:text-[#141413]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#workflows" className="transition-colors hover:text-[#141413]">
                    Workflows
                  </a>
                </li>
                <li>
                  <a href="#formats" className="transition-colors hover:text-[#141413]">
                    Formats &amp; Skills
                  </a>
                </li>
                <li>
                  <a href="#local-first" className="transition-colors hover:text-[#141413]">
                    Local-first
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#141413]">Download</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#6B6B68]">
                <li>
                  <a href={SITE_CONFIG.dmgDownloadUrl} className="transition-colors hover:text-[#141413]">
                    macOS (.dmg)
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.releasesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#141413]"
                  >
                    Release notes
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#141413]"
                  >
                    Build with Cargo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#141413]">Ecosystem</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#6B6B68]">
                <li>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#141413]"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.landingRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#141413]"
                  >
                    Landing Source
                  </a>
                </li>
                <li>
                  <span className="text-[#6B6B68]">Works with agy, Claude, Codex</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/[0.08] pt-6 text-xs text-[#6B6B68] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.appName}. Crafted for macOS.</p>
          <p className="font-mono">v{SITE_CONFIG.version} · {SITE_CONFIG.platform}</p>
        </div>
      </footer>
    </>
  );
}
