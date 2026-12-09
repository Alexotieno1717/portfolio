import { IAboutPage } from '../../../../types';

interface AboutTopSectionProps {
  data: IAboutPage;
}

const fields = [
  { k: 'Role', v: 'Design + development' },
  { k: 'Location', v: 'Nairobi, Kenya' },
  { k: 'Focus', v: 'End-to-end product builds' },
  { k: 'Status', v: 'Available for select work' },
];

const AboutTopSection = ({ data }: AboutTopSectionProps) => (
  <section className="relative mx-auto max-w-4xl px-4 pb-16 pt-28 xl:max-w-[1031px] lg:px-0 lg:pb-24">
    <span
      className="pointer-events-none absolute left-0 top-20 hidden h-4 w-4 border-l border-t border-primary-purple/50 lg:block"
      aria-hidden="true"
    />
    <span
      className="pointer-events-none absolute bottom-16 right-0 hidden h-4 w-4 border-b border-r border-primary-purple/50 lg:block"
      aria-hidden="true"
    />

    <p className="mb-9 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
      Spec sheet <span className="text-primary-purple">/</span> model: a.otieno-01
    </p>

    <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div>
        <h1 className="font-dossier text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white md:text-5xl">
          Web designer &amp;
          <br />
          <span className="text-primary-purple">full-stack</span> developer.
        </h1>

        <div className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25">
          {fields.map((field) => (
            <div className="bg-[#101116] p-4" key={field.k}>
              <p className="font-dossier-mono text-[10px] uppercase tracking-[0.14em] text-primary-gray/70">{field.k}</p>
              <p className="mt-1.5 text-sm text-white">{field.v}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-xl text-sm leading-7 text-primary-gray">{data.description}</p>
      </div>

      <div className="relative mx-auto w-full max-w-sm border border-primary-gray/30 bg-[#111218] p-5 lg:max-w-none">
        <img src={data.img} alt="Abstract representation of Alex's development work" className="w-full" />
        <div className="mt-4 flex items-center justify-between border-t border-primary-gray/25 pt-4 font-dossier-mono text-[10px] uppercase tracking-[0.14em] text-primary-gray/70">
          <span>Fig. 01</span>
          <span className="text-primary-purple">Alex Otieno</span>
        </div>
      </div>
    </div>
  </section>
);

export default AboutTopSection;
