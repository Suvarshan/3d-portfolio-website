import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import { ABOUT_TEXT } from '../data/portfolioData';

const HIGHLIGHTS = ['2.5+ years', 'Enterprise apps', 'AI integrations', 'Cloud architecture'];

export default function AboutSection() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-stretch">
        <FadeIn delay={0.08} y={24} className="flex-1">
          <div className="glass-panel rounded-[32px] border border-[#e5e7eb] p-8 sm:p-10 md:p-12">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#475569] sm:text-sm">
              About me
            </p>
            <h2 className="hero-heading mt-4 text-4xl font-semibold leading-none tracking-[-0.02em] sm:text-5xl md:text-6xl">
              I focus on building software that is practical, scalable, and easy to grow.
            </h2>
            <div className="mt-6 text-base leading-8 text-[#475569] sm:text-lg">
              <AnimatedText text={ABOUT_TEXT} />
            </div>
            <div className="mt-8">
              <ContactButton />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.16} y={24} className="lg:w-[320px]">
          <div className="rounded-[32px] border border-[#e5e7eb] bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#475569]">
              Focus areas
            </p>
            <div className="mt-6 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] px-4 py-3 text-sm uppercase tracking-[0.25em] text-[#334155]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
