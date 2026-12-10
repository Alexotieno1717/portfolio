import Link from 'next/link';
import { IHomePage } from '../../../types';

interface ProjectSectionProps {
  data: IHomePage;
}

const ProjectSection = ({ data }: ProjectSectionProps) => {
  const [featured, ...supportingProjects] = data.Projects.items;

  if (!featured) return null;

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 font-dossier-mono text-xs uppercase tracking-[0.18em] text-primary-gray">
            <span className="text-primary-purple">§1</span> — featured cases
          </p>
          <h2 className="font-dossier text-4xl font-bold uppercase text-white">
            Selected <span className="text-primary-purple">work.</span>
          </h2>
        </div>
        <Link
          href="/project"
          className="w-fit border-b border-primary-purple pb-1 font-dossier-mono text-sm text-primary-gray transition hover:text-white"
        >
          View full archive <span className="text-primary-purple">↗</span>
        </Link>
      </div>

      <article className="group grid overflow-hidden border border-primary-gray/35 bg-[#1d2026] md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-[260px] overflow-hidden border-b border-primary-gray/30 bg-[#20232a] md:min-h-0 md:border-b-0 md:border-r">
          <span className="absolute left-3 top-3 z-10 border border-white/20 bg-[#16181d] px-2 py-1 font-dossier-mono text-[10px] uppercase tracking-wider text-white/90 shadow-lg shadow-black/40">
            case-01
          </span>
          <img
            src={featured.img}
            alt={featured.title}
            className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <p className="font-dossier-mono text-[11px] text-primary-purple">case-01 / featured</p>
          <h3 className="mt-3 font-dossier text-2xl font-bold text-white md:text-3xl">{featured.title}</h3>
          <p className="mt-3 text-sm leading-6 text-primary-gray">{featured.description}</p>
          <div className="mt-6 grid max-w-sm grid-cols-2 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25">
            <div className="bg-[#16181d] p-3">
              <p className="font-dossier-mono text-[9px] uppercase tracking-[0.12em] text-primary-gray/70">Stack</p>
              <p className="mt-1 text-xs text-white">{featured.languages}</p>
            </div>
            <div className="bg-[#16181d] p-3">
              <p className="font-dossier-mono text-[9px] uppercase tracking-[0.12em] text-primary-gray/70">Status</p>
              <p className="mt-1 text-xs text-[#5fd38b]">{featured.buttonLable}</p>
            </div>
          </div>
          <Link
            href={featured.buttonLink}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-2 pt-6 font-dossier-mono text-sm font-medium text-white transition hover:text-primary-purple"
          >
            Visit project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/30 bg-primary-gray/20 sm:grid-cols-2">
        {supportingProjects.map((item, index) => (
          <article className="group flex flex-col overflow-hidden bg-[#1b1e24] transition hover:bg-[#1f232a]" key={item.id}>
            <div className="relative overflow-hidden border-b border-primary-gray/20 bg-[#20232a]">
              <span className="absolute left-3 top-3 z-10 border border-white/20 bg-[#16181d] px-2 py-1 font-dossier-mono text-[10px] uppercase tracking-wider text-white/90 shadow-lg shadow-black/40">
                case-0{index + 2}
              </span>
              <img
                src={item.img}
                alt={item.title}
                className="aspect-[16/9] w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="font-dossier-mono text-[11px] text-primary-purple">case-0{index + 2} / featured</span>
                <span className="font-dossier-mono text-[10px] text-primary-gray">{item.buttonLable}</span>
              </div>
              <h3 className="mt-4 font-dossier text-xl font-bold text-white transition group-hover:text-primary-purple">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-primary-gray">{item.description}</p>
              <Link
                href={item.buttonLink}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 pt-5 font-dossier-mono text-sm text-white transition hover:text-primary-purple"
              >
                View project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
