import { IAboutPage } from '../../../../types';

interface AboutTopSectionProps {
  data: IAboutPage;
}

const AboutTopSection = ({ data }: AboutTopSectionProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-16 pt-28 xl:max-w-[1031px] lg:px-0 lg:pb-24">
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <div>
        <p className="mb-5 text-sm uppercase tracking-[0.18em] text-primary-purple">01 · The person behind the work</p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">
          I care about the <span className="text-primary-purple">feel</span> as much as the function.
        </h1>
        <p className="mt-7 max-w-xl leading-7 text-primary-gray">{data.description}</p>
        <div className="mt-9 grid max-w-xl grid-cols-3 gap-px overflow-hidden border border-primary-gray/30 bg-primary-gray/30">
          <div className="bg-[#1b1e24] p-4">
            <p className="text-2xl font-medium text-white">Web</p>
            <p className="mt-1 text-xs text-primary-gray">Design &amp; build</p>
          </div>
          <div className="bg-[#1b1e24] p-4">
            <p className="text-2xl font-medium text-white">Full</p>
            <p className="mt-1 text-xs text-primary-gray">Stack mindset</p>
          </div>
          <div className="bg-[#1b1e24] p-4">
            <p className="text-2xl font-medium text-white">KE</p>
            <p className="mt-1 text-xs text-primary-gray">Nairobi based</p>
          </div>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
        <div className="absolute -inset-5 border border-primary-purple/35" />
        <div className="absolute -right-7 -top-7 h-32 w-32 rounded-full bg-primary-purple/20 blur-2xl" />
        <div className="relative overflow-hidden border border-primary-gray/40 bg-[#20232a]">
          <img src={data.img} alt="Abstract representation of Alex's development work" className="w-full p-5" />
          <div className="flex items-center justify-between border-t border-primary-gray/30 px-5 py-4">
            <span className="text-sm text-white">Alex Otieno</span>
            <span className="text-xs uppercase tracking-widest text-primary-purple">Creative technologist</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutTopSection;
