import { IAboutPage } from '../../../../types';

interface AboutSkillsProps {
  data: IAboutPage;
}

const AboutSkills = ({ data }: AboutSkillsProps) => (
  <section className="mx-auto max-w-4xl px-4 pb-16 xl:max-w-[1031px] lg:px-0 lg:pb-24">
    <div className="mb-9 flex items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-sm uppercase tracking-[0.16em] text-primary-purple">02 · Toolkit</p>
        <h2 className="text-3xl font-medium text-white">
          A flexible stack,
          <br />
          chosen with intention.
        </h2>
      </div>
      <span className="hidden text-sm text-primary-gray md:block">{data.skills.skill.length} capabilities</span>
    </div>
    <div className="border-t border-primary-gray/30">
      {data.skills.skill.map((item, index) => (
        <article
          className="group grid gap-3 border-b border-primary-gray/30 py-5 transition md:grid-cols-[4rem_11rem_1fr] md:items-center md:gap-6"
          key={item.title}
        >
          <span className="text-sm text-primary-purple">0{index + 1}</span>
          <h3 className="text-lg font-medium text-white transition group-hover:text-primary-purple">{item.title}</h3>
          <p className="text-sm leading-7 text-primary-gray">{item.languages}</p>
        </article>
      ))}
    </div>
  </section>
);

export default AboutSkills;
