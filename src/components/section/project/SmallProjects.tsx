import Link from 'next/link';
import { IProjectPage } from '../../../../types';

interface SmallProjectsProps {
  data: IProjectPage;
}

const SmallProjects = ({ data }: SmallProjectsProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-20 pt-12 xl:max-w-[1031px] lg:px-0">
    <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-primary-purple">The lab</p>
        <h2 className="text-3xl font-medium text-white">
          Small projects,
          <br />
          big curiosity.
        </h2>
      </div>
      <p className="max-w-xs text-sm leading-6 text-primary-gray">
        A collection of prototypes, open-source experiments, and design explorations.
      </p>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {data.smallProject.items.map((item, index) => (
        <article
          className="group flex min-h-[220px] flex-col border border-primary-gray/30 bg-[#1b1e24]/70 p-5 transition hover:-translate-y-1 hover:border-primary-purple/70"
          key={item.id}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-primary-purple">NOTE_{String(index + 1).padStart(2, '0')}</span>
            <span className="text-xs text-primary-gray">{item.language.split(' ').slice(0, 2).join(' · ')}</span>
          </div>
          <h3 className="mt-7 text-xl font-medium text-white transition group-hover:text-primary-purple">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-primary-gray">{item.description}</p>
          <Link
            href={item.buttonLink}
            target="_blank"
            rel="noreferrer"
            className="mt-auto pt-5 text-sm text-white transition hover:text-primary-purple"
          >
            Open {item.buttonLable.toLowerCase()} →
          </Link>
        </article>
      ))}
    </div>
  </section>
);

export default SmallProjects;
