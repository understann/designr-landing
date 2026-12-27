import { useEffect, useState } from 'react';
import { Download, Github } from 'lucide-react';
import { SITE_CONFIG } from '../config';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'Formats', href: '#formats' },
  { label: 'Local-first', href: '#local-first' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-14 bg-white/88 backdrop-blur-md transition-[border-color,background-color] duration-200 ${
        scrolled ? 'border-b border-black/[0.08]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-8">
        {/* Left: Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[#141413]"
        >
          <img
            src="/logo.png"
            alt="designr"
            className="h-6 w-6 rounded-full object-cover shadow-xs"
          />
          <span>{SITE_CONFIG.appName}</span>
        </a>

        {/* Center: Section Navigation */}
        <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B6B68] transition-colors duration-150 hover:text-[#141413]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: GitHub + Scroll-morphing Download pill */}
        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#6B6B68] transition-colors duration-150 hover:text-[#141413] sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={SITE_CONFIG.dmgDownloadUrl}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-200 ${
              scrolled
                ? 'bg-[#FF5C28] text-white shadow-xs hover:bg-[#EA580C]'
                : 'bg-white text-[#141413] ring-1 ring-inset ring-black/[0.12] hover:bg-black/[0.04]'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </header>
  );
}
