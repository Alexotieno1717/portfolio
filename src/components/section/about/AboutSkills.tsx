import { IAboutPage } from '../../../../types';

interface AboutSkillsProps {
  data: IAboutPage;
}

const codePrefix: Record<string, string> = {
  Language: 'LANG',
  Frameworks: 'FRM',
  Database: 'DB',
  Tools: 'TLS',
  Others: 'OTH',
};

// Mock data separates entries with a plain space, which breaks multi-word
// tech names like "React Native" when split — guard those before splitting.
const multiWordTerms = ['React Native'];

const formatLanguages = (value: string) => {
  const guarded = multiWordTerms.reduce(
    (acc, term) => acc.split(term).join(term.replace(' ', ' ')),
    value
  );
  return guarded.split(' ').join(', ');
};

const AboutSkills = ({ data }: AboutSkillsProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-16 xl:max-w-[1031px] lg:px-0 lg:pb-24">
    <h2 className="mb-7 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
      <span className="text-primary-purple">§2</span> — skills inventory
    </h2>
    <div className="border border-primary-gray/30">
      {data.skills.skill.map((item, index) => {
        const code = `${codePrefix[item.title] ?? item.title.slice(0, 3).toUpperCase()}-0${index + 1}`;

        return (
          <article
            className="group grid gap-2 border-b border-primary-gray/30 last:border-b-0 even:bg-white/[0.02] md:grid-cols-[7rem_1fr] md:items-center"
            key={item.title}
          >
            <div className="flex items-center gap-3 border-b border-primary-gray/20 px-5 py-3 font-dossier-mono text-xs text-primary-purple md:border-b-0 md:border-r md:border-primary-gray/30 md:py-4">
              <span className="sr-only">{item.title}: </span>
              {code}
            </div>
            <p className="px-5 py-3 text-sm leading-7 text-primary-gray transition group-hover:text-white md:py-4">
              {formatLanguages(item.languages)}
            </p>
          </article>
        );
      })}
    </div>
  </section>
);

export default AboutSkills;
