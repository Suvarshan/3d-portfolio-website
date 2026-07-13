import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#f8fafc] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={24}>
          <div className="mb-10 text-center sm:mb-14">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#64748b] sm:text-sm">
              Selected work
            </p>
            <h2 className="hero-heading mt-3 font-black uppercase" style={{ fontSize: 'clamp(2.6rem, 10vw, 4.2rem)' }}>
              Projects
            </h2>
          </div>
        </FadeIn>

        <div className="grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  return (
    <FadeIn delay={index * 0.08} y={22}>
      <div className="group flex h-full flex-col rounded-[28px] border border-[#e2e8f0] bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd5e1]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[2rem] font-black leading-none text-[#111827] sm:text-[2.4rem]">
            {project.number}
          </span>
          <span className="rounded-full border border-[#e2e8f0] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#64748b]">
            {project.category}
          </span>
        </div>

        <div className="mt-6 flex h-40 items-center justify-center rounded-[24px] text-6xl" style={{ background: project.gradient }}>
          {project.icon}
        </div>

        <h3 className="mt-6 text-lg font-semibold uppercase tracking-[0.16em] text-[#111827] sm:text-xl">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[#475569]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border border-[#e2e8f0] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#334155]">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <LiveProjectButton />
        </div>
      </div>
    </FadeIn>
  );
}
