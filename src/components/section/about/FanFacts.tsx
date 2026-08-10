const facts = [
  ['01', 'Code + creativity', 'I enjoy the space where design thinking and engineering meet.'],
  ['02', 'Summer person', 'Sunshine ☀️ over cold days ❄️, always.'],
  ['03', 'Off-screen mode', 'Football fan when I’m not building on the web. ⚽️'],
  ['04', 'Fuel', 'Pizza and pasta make a surprisingly good debugging companion. 🍕🍝'],
];

const FanFacts = () => (
  <section className="mx-auto max-w-4xl px-4 pb-20 xl:max-w-[1031px] lg:px-0">
    <div className="relative overflow-hidden border border-primary-gray/35 bg-[#1d2026]/70 p-6 md:p-9">
      <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full border border-primary-purple/25" />
      <p className="relative mb-3 text-sm uppercase tracking-[0.16em] text-primary-purple">03 · Beyond the browser</p>
      <h2 className="relative mb-8 text-3xl font-medium text-white">A few human details.</h2>
      <div className="relative grid gap-3 md:grid-cols-2">
        {facts.map(([number, title, description]) => (
          <article className="border border-primary-gray/30 bg-[#16181d]/70 p-5" key={number}>
            <span className="text-sm text-primary-purple">{number}</span>
            <h3 className="mt-5 text-lg font-medium text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-primary-gray">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FanFacts;
