import Link from 'next/link';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/project' },
  { label: 'Contact', href: '/contacts' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Alexotieno1717', icon: '/project/Github.svg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alex-otieno-66a049162/', icon: '/project/Linkedin.svg' },
  { label: 'Twitter', href: 'https://twitter.com/Bug_Killer01', icon: '/project/Twitter.svg' },
];

const Footer = () => (
  <footer className="relative mt-8 overflow-hidden border-t border-primary-gray/25 bg-[#15171c]">
    <div className="pointer-events-none absolute -left-28 top-0 h-64 w-64 rounded-full bg-primary-purple/10 blur-3xl" />
    <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[#778bdd]/10 blur-3xl" />

    <div className="relative mx-auto max-w-4xl px-4 pt-14 xl:max-w-[1031px] lg:px-0 lg:pt-20">
      <div className="grid gap-12 border-b border-primary-gray/20 pb-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16 lg:grid-cols-[1.4fr_0.6fr_0.65fr]">
        <div>
          <Link href="/" className="inline-flex" aria-label="Alex Otieno home">
            <img src="/logo.svg" alt="Alex Otieno" className="w-40 sm:w-48" />
          </Link>
          <h2 className="mt-6 max-w-sm text-2xl font-medium leading-snug text-white">
            Building thoughtful digital experiences, one detail at a time.
          </h2>
          <a
            href="mailto:alexotieno900@gmail.com"
            className="group mt-7 inline-flex items-center gap-3 border border-primary-purple/70 px-4 py-2.5 text-sm text-white transition duration-300 hover:-translate-y-1 hover:bg-primary-purple hover:shadow-[0_12px_30px_rgba(199,120,221,0.22)]"
          >
            Let&apos;s work together <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">↗</span>
          </a>
        </div>

        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-primary-purple">Explore</p>
          <nav aria-label="Footer navigation">
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link className="group inline-flex items-center gap-2 text-sm text-primary-gray transition hover:text-white" href={item.href}>
                    <span className="text-primary-purple opacity-0 transition group-hover:opacity-100">/</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-primary-purple">Find me online</p>
          <div className="flex gap-2">
            {socialLinks.map((item) => (
              <Link
                className="group flex h-11 w-11 items-center justify-center border border-primary-gray/25 transition duration-300 hover:-translate-y-1 hover:border-primary-purple hover:bg-primary-purple/15"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                key={item.label}
              >
                <img className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" src={item.icon} alt="" />
              </Link>
            ))}
          </div>
          <p className="mt-7 text-sm leading-6 text-primary-gray">
            Based in Nairobi, Kenya.
            <br />
            Available worldwide.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 py-6 text-xs text-primary-gray sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Alex Otieno. All rights reserved.</p>
        <p>Designed &amp; built with care.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
