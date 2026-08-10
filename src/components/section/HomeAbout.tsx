import Link from 'next/link';
import { IHomePage } from '../../../types';

interface HomeAboutProps {
  data: IHomePage;
}

const HomeAbout = ({ data }: HomeAboutProps) => (
  <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
    <div className="mb-10 flex items-center gap-4">
      <h2 className="text-3xl font-medium text-white">
        <span className="text-primary-purple">#</span>
        {data.aboutMe.title}
      </h2>
      <span className="hidden h-px flex-1 bg-primary-purple/60 md:block" />
    </div>
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="border border-primary-gray/35 bg-[#1d2026]/70 p-7 md:p-9">
        <p className="text-xs uppercase tracking-[0.18em] text-primary-purple">A little introduction</p>
        <h3 className="mt-5 max-w-xl text-3xl font-medium leading-tight text-white md:text-4xl">
          Building clear, thoughtful interfaces for people and businesses.
        </h3>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-primary-gray md:text-base">{data.aboutMe.descrption}</p>
        <Link
          href={data.aboutMe.buttonLink}
          className="mt-8 inline-flex items-center gap-3 border border-primary-purple px-5 py-3 text-sm font-medium text-white transition hover:bg-primary-purple"
        >
          {data.aboutMe.buttonLable}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="relative overflow-hidden border border-primary-gray/35 bg-[#191b21] p-6 md:p-8">
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-primary-purple/30" />
        <p className="relative text-xs uppercase tracking-[0.18em] text-primary-purple">How I work</p>
        <div className="relative mt-8 space-y-7">
          {[
            ['01', 'Listen', 'Understand the real problem before choosing a solution.'],
            ['02', 'Shape', 'Turn ideas into a focused, usable digital experience.'],
            ['03', 'Ship', 'Build with care, test the details, and keep improving.'],
          ].map(([number, title, copy]) => (
            <div className="grid grid-cols-[2.5rem_1fr] gap-4" key={number}>
              <span className="pt-1 text-sm text-primary-purple">{number}</span>
              <div>
                <h3 className="text-lg font-medium text-white">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-primary-gray">{copy}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="relative mt-8 border-t border-primary-gray/30 pt-5">
          <p className="text-sm text-white">Good design should feel obvious, not loud.</p>
        </div>
      </div>
    </div>
  </section>
);

export default HomeAbout;
