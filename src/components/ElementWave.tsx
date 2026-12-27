import { motion } from 'framer-motion';

const WAVE_ITEMS = [
  {
    label: 'Arch Frame',
    bg: 'bg-[#FFF3EE]',
    border: 'border-[#FF5C28]/25',
    shape: 'rounded-t-full rounded-b-xl',
    accent: 'bg-[#FF5C28]',
    tilt: -5,
    y: 12,
  },
  {
    label: 'agy CLI',
    bg: 'bg-[#141413]',
    border: 'border-black/15',
    shape: 'rounded-2xl',
    accent: 'bg-[#FF7A45]',
    dark: true,
    tilt: 3,
    y: -10,
  },
  {
    label: 'Sunset Orb',
    bg: 'bg-gradient-to-br from-[#FF5238] via-[#FF7330] to-[#FFA43B]',
    border: 'border-transparent',
    shape: 'rounded-full',
    accent: 'bg-white/90',
    dark: true,
    tilt: -3,
    y: 8,
  },
  {
    label: 'Display Type',
    bg: 'bg-[#F5F4F2]',
    border: 'border-black/[0.08]',
    shape: 'rounded-2xl',
    accent: 'bg-[#141413]',
    tilt: 4,
    y: -14,
    glyph: 'Aa',
  },
  {
    label: 'Claude CLI',
    bg: 'bg-[#FEF0E6]',
    border: 'border-[#EA580C]/20',
    shape: 'rounded-[24px]',
    accent: 'bg-[#EA580C]',
    tilt: -4,
    y: 6,
  },
  {
    label: 'Bento Grid',
    bg: 'bg-[#F5F4F2]',
    border: 'border-black/[0.08]',
    shape: 'rounded-2xl',
    accent: 'bg-[#FF5C28]',
    tilt: 5,
    y: -8,
  },
  {
    label: 'Codex CLI',
    bg: 'bg-[#1F1F1D]',
    border: 'border-black/15',
    shape: 'rounded-full',
    accent: 'bg-[#FFB36B]',
    dark: true,
    tilt: -3,
    y: 14,
  },
  {
    label: 'SKILL.md',
    bg: 'bg-[#FFF3EE]',
    border: 'border-[#FF5C28]/30',
    shape: 'rounded-2xl',
    accent: 'bg-[#FF5C28]',
    tilt: 4,
    y: -10,
  },
  {
    label: 'PDF Export',
    bg: 'bg-[#F5F4F2]',
    border: 'border-black/[0.08]',
    shape: 'rounded-[22px]',
    accent: 'bg-[#141413]',
    tilt: -4,
    y: 8,
  },
];

export function ElementWave() {
  return (
    <div className="mt-14 overflow-x-clip py-6">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9 lg:gap-4">
        {WAVE_ITEMS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: item.y + 22, rotate: item.tilt }}
            whileInView={{ opacity: 1, y: item.y, rotate: item.tilt }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: item.y - 6, rotate: 0, transition: { duration: 0.18 } }}
            className={`flex aspect-square flex-col items-center justify-center border p-3 text-center shadow-xs ${item.bg} ${item.border} ${item.shape}`}
          >
            {item.glyph ? (
              <span className="text-2xl font-semibold tracking-[-0.03em] text-[#141413]">
                {item.glyph}
              </span>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className={`h-3 w-1.5 rounded-full ${item.accent}`} />
                <span className={`h-3 w-1.5 rounded-full ${item.accent}`} />
              </div>
            )}
            <span
              className={`mt-2.5 text-[11px] font-medium tracking-[-0.01em] ${
                item.dark ? 'text-white/90' : 'text-[#141413]'
              }`}
            >
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
