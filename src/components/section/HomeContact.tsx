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

const HomeContact = ({ data }: HomeContactProps) => (
  <section className="mx-auto max-w-4xl px-4 py-16 xl:max-w-[1031px] lg:px-0 lg:py-20">
    <div className="mb-10 flex items-center gap-4">
      <h2 className="text-3xl font-medium text-white">
        <span className="text-primary-purple">#</span>
        {data.contacts.title}
      </h2>
      <span className="hidden h-px flex-1 bg-primary-purple/60 md:block" />
    </div>
    <div className="grid gap-8 md:grid-cols-12 md:gap-14">
      <p className="max-w-2xl text-base leading-7 text-primary-gray md:col-span-7">{data.contacts.description}</p>
      <div className="border border-primary-gray/40 bg-[#1d2026]/60 p-5 md:col-span-5">
        <h3 className="mb-4 text-sm font-semibold text-white">{data.contacts.contacts.title}</h3>
        <div className="space-y-3">
          {data.contacts.contacts.contact.map((item) => {
            const href = contactHref(item.id, item.description);
            const content = (
              <>
                <img className="h-5 w-5" src={item.img} alt="" />
                <span>{item.description}</span>
              </>
            );
            return href ? (
              <a
                className="flex items-center gap-3 text-sm text-primary-gray transition hover:text-primary-purple"
                href={href}
                target={item.id === 'linkedin' ? '_blank' : undefined}
                rel={item.id === 'linkedin' ? 'noreferrer' : undefined}
                key={item.id}
              >
                {content}
              </a>
            ) : (
              <div className="flex items-center gap-3 text-sm text-primary-gray" key={item.id}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default HomeContact;
