import Link from 'next/link';
import { IProjectPage } from '../../../../types';

interface CompleteProjectProps {
  data: IProjectPage;
}

const CompleteProject = ({ data }: CompleteProjectProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-12 pt-28 xl:max-w-[1031px] lg:px-0">
    <header className="mb-10 flex flex-col justify-between gap-6 border-b border-primary-gray/30 pb-8 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary-purple">Work archive / 2026</p>
        <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">
          Selected
          <br />
          <span className="text-primary-purple">projects.</span>
        </h1>
      </div>
      <p className="max-w-xs text-sm leading-6 text-primary-gray">
        {data.descrption}. Built at the intersection of strategy, interface, and code.
      </p>
    </header>
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-lg text-white">
        <span className="mr-2 text-primary-purple">✦</span>Featured experiments
      </h2>
      <span className="text-xs uppercase tracking-wider text-primary-gray">Scroll to explore</span>
    </div>
    <div className="grid gap-5 md:grid-cols-2">
      {data.Projects.items.map((item, index) => {
        const isLead = index === 0;
        return (
          <article
            key={item.id}
            className={`group relative min-h-[320px] overflow-hidden border border-primary-gray/35 bg-[#1d2026] ${
              isLead ? 'md:col-span-2 md:min-h-[440px]' : ''
            }`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#13151a] via-[#13151a]/35 to-transparent" />
            <div className={`relative flex h-full flex-col justify-between p-5 ${isLead ? 'md:p-8' : ''}`}>
              <div>
                <span className="inline-block rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[10px] uppercase tracking-widest text-white/90">
                  0{index + 1} / {isLead ? 'featured' : 'project'}
                </span>
                <p className="mt-3 max-w-[15rem] text-[10px] uppercase leading-4 tracking-wider text-primary-gray">
                  {item.languages}
                </p>
              </div>
              <div className="max-w-xl">
                <h3 className={`${isLead ? 'text-3xl md:text-4xl' : 'text-2xl'} font-medium text-white`}>
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-primary-gray">{item.description}</p>
                <Link
                  href={item.buttonLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-primary-purple"
                >
                  {item.buttonLable}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default CompleteProject;
