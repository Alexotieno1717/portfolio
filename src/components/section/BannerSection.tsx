import Link from 'next/link';
import { IHomePage } from '../../../types';

interface BannerSectionProps {
  data: IHomePage;
}

const BannerSection = ({ data }: BannerSectionProps) => (
  <section className="relative mx-auto max-w-4xl px-4 pb-16 pt-28 xl:max-w-[1031px] lg:px-0 lg:pb-24">
    <span
      className="pointer-events-none absolute left-0 top-24 hidden h-4 w-4 border-l border-t border-primary-purple/50 lg:block"
      aria-hidden="true"
    />
    <span
      className="pointer-events-none absolute bottom-10 right-0 hidden h-4 w-4 border-b border-r border-primary-purple/50 lg:block"
      aria-hidden="true"
    />

    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <p className="mb-5 flex items-center gap-2 font-dossier-mono text-xs uppercase tracking-[0.18em] text-primary-gray">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5fd38b] shadow-[0_0_8px_#5fd38b]" /> available for new projects
        </p>
        <p className="mb-3 font-dossier-mono text-sm text-primary-purple">Hi, I&apos;m Alex.</p>
        <h1 className="max-w-2xl font-dossier text-5xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
          I design <span className="text-primary-purple">useful</span> things for the web.
        </h1>
        <p className="mt-7 max-w-xl text-base leading-7 text-primary-gray md:text-lg">
          {data.landingHero.description}. From first sketch to polished, maintainable product.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={data.landingHero.buttonLink}
            className="inline-flex items-center gap-3 bg-primary-purple px-5 py-3 font-dossier-mono text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#d48be6]"
          >
            {data.landingHero.buttonLable}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/project" className="font-dossier-mono text-sm text-primary-gray transition hover:text-white">
            Browse selected work <span className="text-primary-purple">↗</span>
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap gap-2">
          <span className="border border-primary-gray/35 px-3 py-2 font-dossier-mono text-xs text-primary-gray">
            TypeScript
          </span>
          <span className="border border-primary-gray/35 px-3 py-2 font-dossier-mono text-xs text-primary-gray">
            React
          </span>
          <span className="border border-primary-gray/35 px-3 py-2 font-dossier-mono text-xs text-primary-gray">
            UI/UX
          </span>
          <span className="border border-primary-gray/35 px-3 py-2 font-dossier-mono text-xs text-primary-gray">
            Full stack
          </span>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[430px] lg:max-w-none">
        <div className="absolute -right-6 -top-6 h-28 w-28 border border-primary-purple/35" />
        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-primary-purple/15 blur-2xl" />
        <div className="relative border border-primary-gray/40 bg-[#1d2026] shadow-2xl shadow-black/30">
          <div className="flex items-center justify-between border-b border-primary-gray/30 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary-purple" />
              <span className="h-2 w-2 rounded-full bg-primary-gray/50" />
              <span className="h-2 w-2 rounded-full bg-primary-gray/50" />
            </div>
            <span className="font-dossier-mono text-[10px] uppercase tracking-[0.16em] text-primary-gray">
              alex@portfolio
            </span>
          </div>
          <div className="relative overflow-hidden bg-gradient-to-br from-[#242833] to-[#17191e] px-5 pt-5">
            <span className="absolute left-5 top-5 z-10 border border-primary-purple/50 bg-[#16181d]/90 px-3 py-1 font-dossier-mono text-[10px] uppercase tracking-wider text-primary-purple">
              Currently crafting
            </span>
            <img
              src={data.landingHero.img}
              alt="Illustration of a developer at work"
              className="mt-5 w-full transition duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="grid grid-cols-2 divide-x divide-primary-gray/30 border-t border-primary-gray/30">
            <div className="p-4">
              <p className="font-dossier-mono text-[10px] uppercase tracking-wider text-primary-gray">Focus</p>
              <p className="mt-1 text-sm text-white">Web experiences</p>
            </div>
            <div className="p-4">
              <p className="font-dossier-mono text-[10px] uppercase tracking-wider text-primary-gray">Now</p>
              <p className="mt-1 text-sm text-white">Olive Tree CMS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default BannerSection;
