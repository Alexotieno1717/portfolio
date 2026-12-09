import { IContactPage } from '../../../../types';

interface ContactSectionProps {
  data: IContactPage;
}

const contactHref = (id: string, value: string | number) => {
  if (id === 'email') return `mailto:${value}`;
  if (id === 'phone') return `tel:${String(value).replace(/\s/g, '')}`;
  if (id === 'linkedin') return 'https://www.linkedin.com/in/alex-otieno-66a049162/';
  return undefined;
};

const engagementFields = [
  { k: 'Based in', v: 'Nairobi, Kenya' },
  { k: 'Replies', v: 'Within 1–2 days' },
  { k: 'Focus', v: 'Web & product builds' },
];

const channelCode: Record<string, string> = {
  email: 'CH-01',
  landmark: 'CH-02',
  linkedin: 'CH-03',
  phone: 'CH-04',
};

const ContactSection = ({ data }: ContactSectionProps) => {
  const email = data.contacts.contact.find((item) => item.id === 'email');

  return (
    <section className="relative mx-auto max-w-4xl px-4 pb-20 pt-28 xl:max-w-[1031px] lg:px-0">
      <span
        className="pointer-events-none absolute left-0 top-24 hidden h-4 w-4 border-l border-t border-primary-purple/50 lg:block"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-10 right-0 hidden h-4 w-4 border-b border-r border-primary-purple/50 lg:block"
        aria-hidden="true"
      />

      <p className="mb-5 flex items-center gap-2 font-dossier-mono text-xs uppercase tracking-[0.18em] text-primary-gray">
        <span className="h-1.5 w-1.5 rounded-full bg-[#5fd38b] shadow-[0_0_8px_#5fd38b]" /> open to new opportunities
      </p>
      <h1 className="max-w-3xl font-dossier text-4xl font-bold uppercase leading-[1.04] tracking-tight text-white md:text-6xl">
        Have a project in mind?
        <br />
        <span className="text-primary-purple">Let&apos;s make it useful.</span>
      </h1>
      <p className="mt-7 max-w-2xl text-base leading-7 text-primary-gray md:text-lg">{data.description1}</p>
      {email && (
        <a
          href={`mailto:${email.description}`}
          className="mt-8 inline-flex items-center gap-3 bg-primary-purple px-5 py-3 font-dossier-mono text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#d48be6]"
        >
          Start a conversation <span aria-hidden="true">→</span>
        </a>
      )}

      <div className="mt-14 max-w-2xl">
        <p className="mb-3 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-purple">{data.subTitle}</p>
        <p className="border-l-2 border-primary-purple py-0.5 pl-4 text-sm leading-7 text-primary-gray">
          {data.description2}
        </p>
      </div>

      <h2 className="mb-6 mt-14 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
        <span className="text-primary-purple">§1</span> — engagement details
      </h2>
      <div className="grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25 sm:grid-cols-3">
        {engagementFields.map((field) => (
          <div className="bg-[#101116] p-4" key={field.k}>
            <p className="font-dossier-mono text-[10px] uppercase tracking-[0.14em] text-primary-gray/70">{field.k}</p>
            <p className="mt-1.5 text-sm text-white">{field.v}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-6 mt-14 font-dossier-mono text-xs uppercase tracking-[0.16em] text-primary-gray">
        <span className="text-primary-purple">§2</span> — {data.contacts.title.toLowerCase()}
      </h2>
      <div className="grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25 sm:grid-cols-2">
        {data.contacts.contact.map((item) => {
          const href = contactHref(item.id, item.description);
          const content = (
            <>
              <p className="font-dossier-mono text-[10px] uppercase tracking-[0.12em] text-primary-purple">
                {channelCode[item.id] ?? 'CH-00'} / {item.id}
              </p>
              <p className="mt-1.5 text-sm text-white">{item.description}</p>
            </>
          );
          const className = 'group bg-[#101116] p-4 transition hover:bg-[#15171c]';

          return href ? (
            <a
              className={className}
              href={href}
              target={item.id === 'linkedin' ? '_blank' : undefined}
              rel={item.id === 'linkedin' ? 'noreferrer' : undefined}
              key={item.id}
            >
              {content}
            </a>
          ) : (
            <div className={className} key={item.id}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactSection;
