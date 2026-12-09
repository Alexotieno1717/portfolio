import Link from 'next/link';
import { IProjectPage } from '../../../../types';

interface CompleteProjectProps {
  data: IProjectPage;
}

const CompleteProject = ({ data }: CompleteProjectProps) => (
  <section className="relative mx-auto max-w-4xl px-4 pb-12 pt-28 xl:max-w-[1031px] lg:px-0">
    <span
      className="pointer-events-none absolute left-0 top-24 hidden h-4 w-4 border-l border-t border-primary-purple/50 lg:block"
      aria-hidden="true"
    />
    <span
      className="pointer-events-none absolute bottom-10 right-0 hidden h-4 w-4 border-b border-r border-primary-purple/50 lg:block"
      aria-hidden="true"
    />

    <header className="mb-10 border-b border-primary-gray/30 pb-8">
      <p className="mb-3 font-dossier-mono text-xs uppercase tracking-[0.18em] text-primary-gray">
        archive <span className="text-primary-purple">/</span> index: projects-07
      </p>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h1 className="font-dossier text-5xl font-bold uppercase leading-[0.98] tracking-tight text-white md:text-6xl">
          Selected
          <br />
          <span className="text-primary-purple">case files.</span>
        </h1>
        <p className="max-w-xs text-sm leading-6 text-primary-gray">
          {data.descrption}. Built at the intersection of strategy, interface, and code.
        </p>
      </div>
    </header>

    <h2 className="mb-6 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
      <span className="text-primary-purple">§1</span> — featured cases
    </h2>

    <div className="flex flex-col gap-5">
      {data.Projects.items.map((item, index) => (
        <article
          key={item.id}
          className="group grid overflow-hidden border border-primary-gray/35 bg-[#1d2026] md:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="relative min-h-[220px] overflow-hidden border-b border-primary-gray/30 bg-[#20232a] md:min-h-0 md:border-b-0 md:border-r">
            <span className="absolute left-3 top-3 z-10 border border-white/20 bg-[#16181d] px-2 py-1 font-dossier-mono text-[10px] uppercase tracking-wider text-white/90 shadow-lg shadow-black/40">
              case-0{index + 1}
            </span>
            <img
              src={item.img}
              alt={item.title}
              className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <p className="font-dossier-mono text-[11px] text-primary-purple">case-0{index + 1} / featured</p>
            <h3 className="mt-3 font-dossier text-2xl font-bold text-white md:text-3xl">{item.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-primary-gray">{item.description}</p>
            <div className="mt-6 grid max-w-sm grid-cols-2 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25">
              <div className="bg-[#16181d] p-3">
                <p className="font-dossier-mono text-[9px] uppercase tracking-[0.12em] text-primary-gray/70">Stack</p>
                <p className="mt-1 text-xs text-white">{item.languages}</p>
              </div>
              <div className="bg-[#16181d] p-3">
                <p className="font-dossier-mono text-[9px] uppercase tracking-[0.12em] text-primary-gray/70">Status</p>
                <p className="mt-1 text-xs text-[#5fd38b]">{item.buttonLable}</p>
              </div>
            </div>
            <Link
              href={item.buttonLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 font-dossier-mono text-sm font-medium text-white transition hover:text-primary-purple"
            >
              Visit project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default CompleteProject;
