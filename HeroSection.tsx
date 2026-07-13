import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import profileImg from '../assets/profile.jpg';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact'];

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-6 sm:px-8 md:px-10 lg:px-12" style={{ overflowX: 'clip' }}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,116,144,0.12),transparent_30%)]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10">
        <FadeIn delay={0} y={-16} as="nav">
          <div className="glass-panel relative z-20 flex items-center justify-between rounded-full px-4 py-3 sm:px-6 md:px-8">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#111827] sm:text-sm">
              Suvarshan
            </span>
            <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-[0.7rem] font-medium uppercase tracking-[0.25em] text-[#334155] transition-all duration-200 hover:text-[#111827] sm:text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <FadeIn delay={0.12} y={24}>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#475569] sm:text-sm">
                Full-stack developer • AI products • cloud systems
              </p>
              <h1 className="hero-heading mt-4 text-5xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-6xl md:text-7xl lg:text-[5.2rem]">
                I build thoughtful digital products that feel fast, clear, and dependable.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#475569] sm:text-lg">
                I create modern web experiences, AI-enabled workflows, and cloud-native platforms for teams that want reliable software without the usual friction.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ContactButton />
                <a href="#projects" className="rounded-full border border-[#cbd5e1] px-5 py-3 text-sm font-medium uppercase tracking-[0.25em] text-[#334155] transition-colors duration-300 hover:bg-[#f8fafc]">
                  See work
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="w-full max-w-[420px] lg:ml-auto">
            <FadeIn delay={0.24} y={24}>
              <Magnet padding={120} strength={2.5} activeTransition="transform 0.28s ease-out" inactiveTransition="transform 0.6s ease-in-out">
                <div className="rounded-[30px] border border-[#e2e8f0] bg-white p-2 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
                  <img src={profileImg} alt="Suvarshan Muntha — Full Stack AI Developer" className="h-[420px] w-full rounded-[24px] object-cover" style={{ willChange: 'transform' }} />
                </div>
              </Magnet>
            </FadeIn>
            <div className="mt-4 flex items-center justify-between rounded-full border border-[#e2e8f0] bg-white/80 px-4 py-3 text-[0.72rem] uppercase tracking-[0.25em] text-[#475569] sm:text-sm">
              <span>Available for select projects</span>
              <span>Based in India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
