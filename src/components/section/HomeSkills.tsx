import { IHomePage } from '../../../types';

interface HomeSkillsProps {
  data: IHomePage;
}

const HomeSkills = ({ data }: HomeSkillsProps) => (
  <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-primary-purple">Capabilities</p>
        <h2 className="text-3xl font-medium text-white md:text-4xl">
          <span className="text-primary-purple">#</span>
          {data.skills.title}
        </h2>
      </div>
      <p className="max-w-[15rem] text-sm leading-6 text-primary-gray sm:text-right">
        A practical toolkit for polished, dependable digital products.
      </p>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
      {data.skills.skill.map((item, index) => {
        const skills = item.languages.split(' ');
        const featured = index < 2;
        const layout = index === 0 ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-4';

        return (
          <article
            className={`group relative min-h-[12.5rem] overflow-hidden border p-5 transition duration-300 hover:-translate-y-1 hover:border-primary-purple/80 hover:shadow-[0_16px_45px_rgba(199,120,221,0.12)] sm:min-h-[13.5rem] ${
              featured
                ? 'bg-gradient-to-br from-primary-purple/[0.14] via-[#22232b] to-[#191b21] sm:col-span-2'
                : 'border-primary-gray/30 bg-white/[0.025]'
            } ${layout}`}
            key={item.title}
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border border-primary-purple/20 transition duration-500 group-hover:scale-150" />
            <div className="relative flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-primary-purple">0{index + 1}</span>
              <span className="h-px flex-1 bg-primary-gray/20" />
            </div>
            <h3 className="relative mt-7 text-xl font-medium text-white">{item.title}</h3>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {skills.map((skill, skillIndex) => (
                <span
                  className="border border-primary-gray/25 bg-black/10 px-2.5 py-1 text-xs leading-5 text-primary-gray transition group-hover:border-primary-purple/35 group-hover:text-white"
                  key={`${item.title}-${skill}-${skillIndex}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default HomeSkills;
