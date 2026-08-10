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

const ContactSection = ({ data }: ContactSectionProps) => {
  const email = data.contacts.contact.find((item) => item.id === 'email');

  return (
    <section className="mx-auto max-w-4xl px-4 pb-20 pt-28 xl:max-w-[1031px] lg:px-0">
      <div className="relative overflow-hidden border border-primary-gray/30 bg-[#1d2026]/70 px-6 py-10 md:px-12 md:py-14">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-primary-purple/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <p className="mb-5 flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-primary-purple">
            <span className="h-2 w-2 rounded-full bg-primary-purple" /> Open to new opportunities
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            Have a project in mind?
            <br />
            <span className="text-primary-purple">Let&apos;s make it useful.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-primary-gray md:text-lg">{data.description1}</p>
          {email && (
            <a
              href={`mailto:${email.description}`}
              className="mt-8 inline-flex items-center gap-3 bg-primary-purple px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#d48be6]"
            >
              Start a conversation <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.16em] text-primary-purple">{data.subTitle}</p>
          <h2 className="text-3xl font-medium text-white">A good collaboration starts with a simple hello.</h2>
          <p className="mt-6 max-w-xl leading-7 text-primary-gray">{data.description2}</p>
          <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden border border-primary-gray/30 bg-primary-gray/30 sm:grid-cols-3">
            <div className="bg-[#1b1e24] p-4">
              <p className="text-xs uppercase tracking-wider text-primary-gray">Based in</p>
              <p className="mt-2 text-sm text-white">Nairobi, Kenya</p>
            </div>
            <div className="bg-[#1b1e24] p-4">
              <p className="text-xs uppercase tracking-wider text-primary-gray">Replies</p>
              <p className="mt-2 text-sm text-white">Within 1–2 days</p>
            </div>
            <div className="col-span-2 bg-[#1b1e24] p-4 sm:col-span-1">
              <p className="text-xs uppercase tracking-wider text-primary-gray">Focus</p>
              <p className="mt-2 text-sm text-white">Web &amp; product builds</p>
            </div>
          </div>
        </div>
        <aside className="h-fit border border-primary-gray/40 bg-black/15 p-6">
          <div className="mb-7 flex items-center justify-between border-b border-primary-gray/30 pb-5">
            <h2 className="font-medium text-white">Contact details</h2>
            <span className="text-primary-purple">↗</span>
          </div>
          <div className="space-y-1">
            {data.contacts.contact.map((item) => {
              const href = contactHref(item.id, item.description);
              const content = (
                <>
                  <span className="flex h-9 w-9 items-center justify-center border border-primary-gray/30">
                    <img className="h-5 w-5" src={item.img} alt="" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-primary-gray">{item.id}</span>
                    <span className="mt-1 block text-sm text-white">{item.description}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  className="flex items-center gap-3 p-3 transition hover:bg-white/5"
                  href={href}
                  target={item.id === 'linkedin' ? '_blank' : undefined}
                  rel={item.id === 'linkedin' ? 'noreferrer' : undefined}
                  key={item.id}
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-3 p-3" key={item.id}>
                  {content}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default ContactSection;
