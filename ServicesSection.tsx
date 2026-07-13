import FadeIn from '../components/FadeIn';
import { SERVICES } from '../data/portfolioData';

export default function ServicesSection() {
  return (
    <section id="skills" className="rounded-t-[40px] bg-[#f8fafc] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={24}>
          <div className="mb-10 text-center sm:mb-14">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#0C0C0C]/60 sm:text-sm">
              What I do
            </p>
            <h2 className="mt-3 font-black uppercase text-[#0C0C0C]" style={{ fontSize: 'clamp(2.6rem, 10vw, 4.2rem)' }}>
              Services
            </h2>
          </div>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.number} delay={i * 0.08} y={20}>
              <div className="rounded-[28px] border border-[#e2e8f0] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[2rem] font-black leading-none text-[#0C0C0C] sm:text-[2.6rem]">
                    {service.number}
                  </span>
                  <div className="h-10 w-10 rounded-full border border-[#0C0C0C]/10 bg-[#0C0C0C]/5" />
                </div>
                <h3 className="mt-6 text-[1.05rem] font-semibold uppercase tracking-[0.18em] text-[#0C0C0C] sm:text-[1.2rem]">
                  {service.name}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-[#0C0C0C]/70 sm:text-[1rem]">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
