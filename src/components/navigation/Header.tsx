import { Links } from '@/constants';
import useScrollPosition from '@/hooks/useScrollPosition';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { Nav } from '../ui/ComponentsStyled';

const Header = () => {
  const [collapsed, setCollapsed] = useState(false);
  const scrollPosition = useScrollPosition();
  const { pathname } = useRouter();

  const primaryLinks = Links.filter((item) => item.id !== 'Contacts' && item.id !== 'Github');
  const githubLink = Links.find((item) => item.id === 'Github');
  const contactLink = Links.find((item) => item.id === 'Contacts');

  return (
    <Nav
      $collapsed={collapsed}
      $scrollPosition={scrollPosition}
      className="fixed left-0 top-0 z-20 w-full transition-all duration-300"
    >
      <div className="relative mx-auto flex max-w-4xl items-center justify-between px-4 py-4 xl:max-w-[1031px] lg:px-0">
        <Link href="/" className="group flex items-center" aria-label="Alex Otieno home">
          <img src="/logo.svg" alt="Alex Otieno" className="w-40 transition group-hover:opacity-80 sm:w-48" />
        </Link>

        <button
          onClick={() => setCollapsed((isCollapsed) => !isCollapsed)}
          type="button"
          className="relative z-10 flex h-9 w-9 items-center justify-center text-primary-gray transition hover:text-white focus:outline-none focus:ring-2 focus:ring-primary-purple lg:hidden"
          aria-controls="site-navigation"
          aria-expanded={collapsed}
        >
          <span className="sr-only">Toggle main menu</span>
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-all duration-300 ${
                collapsed ? 'top-1/2 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                collapsed ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-all duration-300 ${
                collapsed ? 'bottom-1/2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>

        <div
          id="site-navigation"
          className={`absolute left-0 top-full w-full overflow-hidden px-4 transition-[max-height] duration-300 ease-in-out lg:static lg:w-auto lg:overflow-visible lg:p-0 lg:transition-none ${
            collapsed ? 'max-h-96' : 'max-h-0 lg:max-h-none'
          }`}
        >
          <ul className="flex flex-col gap-1 border border-white/10 bg-[#20232a] p-3 font-medium lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0">
            {primaryLinks.map((item) => {
              const isActive = pathname === item.url;

              return (
                <li key={item.id}>
                  <Link
                    href={item.url}
                    onClick={() => setCollapsed(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block px-3 py-2 text-sm transition hover:text-white ${
                      isActive ? 'text-white' : 'text-primary-gray'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 hidden h-px bg-primary-purple transition-opacity lg:block ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}

            {githubLink && (
              <li className="lg:ml-1">
                <Link
                  href={githubLink.url}
                  target={githubLink.target}
                  rel="noreferrer"
                  onClick={() => setCollapsed(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-primary-gray transition hover:text-white"
                >
                  <img src="/project/Github.svg" alt="" className="h-4 w-4 opacity-80" />
                  {githubLink.label}
                </Link>
              </li>
            )}

            {contactLink && (
              <li className="mt-2 lg:ml-3 lg:mt-0">
                <Link
                  href={contactLink.url}
                  onClick={() => setCollapsed(false)}
                  className="block border border-primary-purple px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-primary-purple"
                >
                  {contactLink.label}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </Nav>
  );
};

export default Header;
