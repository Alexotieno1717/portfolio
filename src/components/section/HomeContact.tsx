import { IHomePage } from '../../../types';

interface HomeContactProps {
  data: IHomePage;
}

const contactHref = (id: string, value: string | number) => {
  if (id === 'email') return `mailto:${value}`;
  if (id === 'phone') return `tel:${String(value).replace(/\s/g, '')}`;
  if (id === 'linkedin') return 'https://www.linkedin.com/in/alex-otieno-66a049162/';
  return undefined;
};

const channelCode: Record<string, string> = {
  email: 'CH-01',
  landmark: 'CH-02',
  linkedin: 'CH-03',
  phone: 'CH-04',
};

const HomeContact = ({ data }: HomeContactProps) => {
  const email = data.contacts.contacts.contact.find((item) => item.id === 'email');

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
      <p className="mb-6 font-dossier-mono text-xs uppercase tracking-[0.18em] text-primary-gray">
        <span className="text-primary-purple">§4</span> — {data.contacts.title.toLowerCase()}
      </p>

      <div className="relative overflow-hidden border border-primary-gray/30 bg-[#1d2026]/70 p-6 md:p-9 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary-purple/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-44 w-44 rounded-full bg-[#778bdd]/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="flex flex-col items-start">
            <p className="flex items-center gap-2 font-dossier-mono text-xs uppercase tracking-[0.2em] text-primary-purple">
              <span className="h-2 w-2 rounded-full bg-primary-purple shadow-[0_0_14px_#c778dd]" /> Available for
              select projects
            </p>
            <h3 className="mt-5 max-w-lg font-dossier text-3xl font-bold uppercase leading-tight text-white md:text-4xl">
              Let&apos;s turn your next idea into something useful.
            </h3>
            <p className="mt-5 max-w-xl text-sm leading-7 text-primary-gray md:text-base">
              {data.contacts.description}
            </p>
            {email && (
              <a
                className="group mt-8 inline-flex items-center gap-3 bg-primary-purple px-5 py-3 font-dossier-mono text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d48be6] hover:shadow-[0_14px_35px_rgba(199,120,221,0.3)]"
                href={`mailto:${email.description}`}
              >
                Start a conversation{' '}
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden border border-primary-gray/25 bg-primary-gray/25 sm:grid-cols-2">
            {data.contacts.contacts.contact.map((item) => {
              const href = contactHref(item.id, item.description);
              const content = (
                <>
                  <p className="font-dossier-mono text-[10px] uppercase tracking-[0.12em] text-primary-purple">
                    {channelCode[item.id] ?? 'CH-00'} / {item.id}
                  </p>
                  <p className="mt-1.5 text-sm text-white">{item.description}</p>
                </>
              );
              const className = 'bg-[#101116] p-4 transition hover:bg-[#15171c]';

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
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
