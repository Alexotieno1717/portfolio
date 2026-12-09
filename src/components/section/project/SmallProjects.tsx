import Link from 'next/link';
import { IProjectPage } from '../../../../types';

interface SmallProjectsProps {
  data: IProjectPage;
}

const SmallProjects = ({ data }: SmallProjectsProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-20 pt-12 xl:max-w-[1031px] lg:px-0">
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
        <span className="text-primary-purple">§2</span> — field notes
      </h2>
      <p className="hidden max-w-xs text-right text-sm leading-6 text-primary-gray sm:block">
        Prototypes, open-source experiments, and design explorations.
      </p>
    </div>
    <div className="grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/30 bg-primary-gray/20 sm:grid-cols-2 lg:grid-cols-3">
      {data.smallProject.items.map((item, index) => (
        <article className="group flex min-h-[220px] flex-col bg-[#1b1e24] p-5 transition hover:bg-[#1f232a]" key={item.id}>
          <div className="flex items-center justify-between">
            <span className="font-dossier-mono text-[11px] text-primary-purple">note-0{index + 1}</span>
            <span className="font-dossier-mono text-[10px] text-primary-gray">{item.buttonLable}</span>
          </div>
          <h3 className="mt-7 font-dossier text-xl font-bold text-white transition group-hover:text-primary-purple">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-primary-gray">{item.description}</p>
          <p className="mt-4 font-dossier-mono text-[10.5px] text-primary-gray/70">
            {item.language.split(' ').join(' · ')}
          </p>
          <Link
            href={item.buttonLink}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 font-dossier-mono text-sm text-white transition hover:text-primary-purple"
          >
            Open {item.buttonLable.toLowerCase()}
            <span aria-hidden="true">→</span>
          </Link>
        </article>
      ))}
    </div>
  </section>
);

export default SmallProjects;
