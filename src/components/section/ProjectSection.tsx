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
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary-purple">Recent work</p>
          <h2 className="text-4xl font-medium text-white">
            Projects that
            <br />
            <span className="text-primary-purple">do the job.</span>
          </h2>
        </div>
        <Link
          href="/project"
          className="w-fit border-b border-primary-purple pb-1 text-sm text-primary-gray transition hover:text-white"
        >
          View all projects <span className="text-primary-purple">↗</span>
        </Link>
      </div>

      <article className="group grid overflow-hidden border border-primary-gray/40 bg-[#1d2026]/70 md:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden bg-[#20232a]">
          <img
            src={featured.img}
            alt={featured.title}
            className="h-full min-h-[280px] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.16em] text-primary-purple">01 / Featured</span>
            <span className="text-xs text-primary-gray">Live project</span>
          </div>
          <h3 className="mt-10 text-3xl font-medium text-white">{featured.title}</h3>
          <p className="mt-3 text-sm leading-7 text-primary-gray">{featured.description}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.1em] text-primary-gray">{featured.languages}</p>
          <Link
            href={featured.buttonLink}
            target="_blank"
            rel="noreferrer"
            className="mt-auto pt-8 text-sm font-medium text-white transition hover:text-primary-purple"
          >
            Visit project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {supportingProjects.map((item, index) => (
          <article
            className="group border border-primary-gray/35 bg-[#1b1e24]/60 p-5 transition hover:border-primary-purple/70"
            key={item.id}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs text-primary-purple">0{index + 2}</span>
              <p className="max-w-[190px] text-right text-[10px] uppercase leading-4 tracking-wider text-primary-gray">
                {item.languages}
              </p>
            </div>
            <img
              src={item.img}
              alt={item.title}
              className="mt-6 aspect-[16/8] w-full object-cover opacity-85 transition duration-500 group-hover:opacity-100"
            />
            <h3 className="mt-5 text-2xl font-medium text-white transition group-hover:text-primary-purple">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-primary-gray">{item.description}</p>
            <Link
              href={item.buttonLink}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-sm text-white transition hover:text-primary-purple"
            >
              View project ↗
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
