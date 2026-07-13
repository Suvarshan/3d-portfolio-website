import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolioData';

const ROW_1_TILES = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
const ROW_2_TILES = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

const GRADIENTS = [
  'linear-gradient(135deg, #18011F, #B600A8)',
  'linear-gradient(135deg, #011F1A, #00B68F)',
  'linear-gradient(135deg, #1F1601, #B67A00)',
  'linear-gradient(135deg, #01111F, #2178B6)',
  'linear-gradient(135deg, #1F0101, #B62141)',
  'linear-gradient(135deg, #12011F, #7621B0)',
];

function gradientFor(index: number) {
  return GRADIENTS[index % GRADIENTS.length];
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const raw = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(raw);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-transparent py-16 sm:py-24 md:py-28">
      <div className="mx-auto mb-8 max-w-6xl px-5 sm:px-8 md:px-10">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.35em] text-[#64748b]">
          Core stack
        </p>
      </div>

      <div
        className="mb-3 flex gap-3"
        style={{
          transform: `translateX(${offset - 200}px)`,
          willChange: 'transform',
        }}
      >
        {ROW_1_TILES.map((tech, i) => (
          <TechTile key={`r1-${i}`} label={tech} gradient={gradientFor(i)} />
        ))}
      </div>

      <div
        className="flex gap-3"
        style={{
          transform: `translateX(${-(offset - 200)}px)`,
          willChange: 'transform',
        }}
      >
        {ROW_2_TILES.map((tech, i) => (
          <TechTile key={`r2-${i}`} label={tech} gradient={gradientFor(i + 3)} />
        ))}
      </div>
    </section>
  );
}

function TechTile({ label, gradient }: { label: string; gradient: string }) {
  return (
    <div
      className="flex-shrink-0 rounded-[24px] border border-[#e2e8f0] bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.07)]"
      style={{
        width: 300,
        height: 180,
        background: gradient,
      }}
    >
      <div className="flex h-full items-center justify-center rounded-[18px] border border-[#e2e8f0] bg-[#f8fafc] px-4 text-center backdrop-blur-sm">
        <span className="text-xl font-semibold uppercase tracking-[0.2em] text-[#334155] sm:text-2xl">
          {label}
        </span>
      </div>
    </div>
  );
}
