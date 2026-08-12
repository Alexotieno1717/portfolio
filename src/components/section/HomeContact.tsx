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

const HomeContact = ({ data }: HomeContactProps) => {
  const email = data.contacts.contacts.contact.find((item) => item.id === 'email');

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
      <div className="mb-10 flex items-center gap-4">
        <h2 className="text-3xl font-medium text-white md:text-4xl">
          <span className="text-primary-purple">#</span>
          {data.contacts.title}
        </h2>
        <span className="hidden h-px flex-1 bg-primary-purple/60 md:block" />
      </div>

      <div className="relative overflow-hidden border border-primary-gray/30 bg-[#1d2026]/70 p-6 md:p-9 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary-purple/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-44 w-44 rounded-full bg-[#778bdd]/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="flex flex-col items-start">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary-purple">
              <span className="h-2 w-2 rounded-full bg-primary-purple shadow-[0_0_14px_#c778dd]" /> Available for select projects
            </p>
            <h3 className="mt-5 max-w-lg text-3xl font-medium leading-tight text-white md:text-4xl">
              Let&apos;s turn your next idea into something people love to use.
            </h3>
            <p className="mt-5 max-w-xl text-sm leading-7 text-primary-gray md:text-base">{data.contacts.description}</p>
            {email && (
              <a
                className="group mt-8 inline-flex items-center gap-3 bg-primary-purple px-5 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d48be6] hover:shadow-[0_14px_35px_rgba(199,120,221,0.3)]"
                href={`mailto:${email.description}`}
              >
                Start a conversation <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
            )}
          </div>

          <aside className="border border-primary-gray/30 bg-[#17191f]/75 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-primary-gray/25 px-2 pb-4">
              <h3 className="text-sm font-medium text-white">{data.contacts.contacts.title}</h3>
              <span className="text-primary-purple">↗</span>
            </div>
            <div className="space-y-1">
              {data.contacts.contacts.contact.map((item) => {
                const href = contactHref(item.id, item.description);
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary-gray/25 transition group-hover:border-primary-purple/60 group-hover:bg-primary-purple/10">
                      <img className="h-5 w-5" src={item.img} alt="" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-primary-gray">{item.id}</span>
                      <span className="mt-1 block truncate text-sm text-white">{item.description}</span>
                    </span>
                    {href && <span className="ml-auto text-primary-gray transition group-hover:translate-x-1 group-hover:text-primary-purple" aria-hidden="true">→</span>}
                  </>
                );
                const className = "group flex items-center gap-3 p-2 transition duration-300 hover:bg-white/[0.045]";

                return href ? (
                  <a className={className} href={href} target={item.id === 'linkedin' ? '_blank' : undefined} rel={item.id === 'linkedin' ? 'noreferrer' : undefined} key={item.id}>
                    {content}
                  </a>
                ) : (
                  <div className={className} key={item.id}>{content}</div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
