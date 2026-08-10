import Link from 'next/link';

const Footer = () => (
  <footer className="border-t border-primary-gray/30 bg-black/10">
    <div className="mx-auto mt-8 max-w-4xl px-4 xl:max-w-[1031px] lg:px-0">
      <div className="flex flex-col justify-between gap-8 pb-8 md:flex-row">
        <div>
          <img src="/logo.svg" alt="Alex Otieno" className="w-48" />
          <p className="pt-4 text-base">Web designer &amp; full-stack developer</p>
          <p className="pt-2 text-xs text-primary-gray">Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
        <div>
          <h2 className="pb-3 text-left">Find me online</h2>
          <div className="flex gap-3">
            <Link href="https://github.com/Alexotieno1717" target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src="/project/Github.svg" alt="" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/alex-otieno-66a049162/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <img src="/project/Linkedin.svg" alt="" />
            </Link>
            <Link href="https://twitter.com/Bug_Killer01" target="_blank" rel="noreferrer" aria-label="Twitter">
              <img src="/project/Twitter.svg" alt="" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-gray/20 py-6 text-center text-sm text-primary-gray">
        © {new Date().getFullYear()} Alex Otieno. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
