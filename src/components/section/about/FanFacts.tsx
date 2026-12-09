const facts = [
  { ref: 'Note A', title: 'Code + creativity', description: 'Where design thinking and engineering meet.' },
  { ref: 'Note B', title: 'Summer person', description: 'Sunshine over cold days, always.' },
  { ref: 'Note C', title: 'Off-screen mode', description: 'Football fan when not building on the web.' },
  { ref: 'Note D', title: 'Fuel', description: 'Pizza and pasta, a solid debugging companion.' },
];

const FanFacts = () => (
  <section className="mx-auto max-w-4xl px-4 pb-20 xl:max-w-[1031px] lg:px-0">
    <h2 className="mb-7 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
      <span className="text-primary-purple">§3</span> — addenda
    </h2>
    <div className="grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/30 bg-primary-gray/20 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <article className="bg-[#101116] p-5" key={fact.ref}>
          <p className="font-dossier-mono text-[11px] uppercase tracking-[0.1em] text-primary-purple">{fact.ref}</p>
          <h3 className="mt-3 text-base font-semibold text-white">{fact.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-primary-gray">{fact.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default FanFacts;
