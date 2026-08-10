import { IHomePage } from '../../../types';

interface HomeSkillsProps {
  data: IHomePage;
}

const HomeSkills = ({ data }: HomeSkillsProps) => (
  <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
    <div className="mb-10 flex items-center gap-4">
      <h2 className="text-3xl font-medium text-white">
        <span className="text-primary-purple">#</span>
        {data.skills.title}
      </h2>
      <span className="hidden h-px flex-1 bg-primary-purple/60 md:block" />
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {data.skills.skill.map((item) => (
        <div
          className="border border-primary-gray/40 bg-white/[0.02] p-4 transition hover:border-primary-purple/60"
          key={item.title}
        >
          <h3 className="mb-3 text-sm font-semibold text-white">{item.title}</h3>
          <p className="text-sm leading-6 text-primary-gray">{item.languages}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HomeSkills;
