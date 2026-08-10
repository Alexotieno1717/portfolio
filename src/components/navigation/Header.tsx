import { Links } from '@/constants';
import useScrollPosition from '@/hooks/useScrollPosition';
import Link from 'next/link';
import { useState } from 'react';
import { Nav } from '../ui/ComponentsStyled';

const Header = () => {
  const [collapsed, setCollapsed] = useState(false);
  const scrollPosition = useScrollPosition();

  return (
    <Nav $collapsed={collapsed} $scrollPosition={scrollPosition} className="fixed left-0 top-0 z-20 w-full transition">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between px-4 py-4 xl:max-w-[1031px] lg:px-0">
        <Link href="/" className="flex items-center" aria-label="Alex Otieno home">
          <img src="/logo.svg" alt="Alex Otieno" className="w-40 sm:w-48" />
        </Link>
        <button
          onClick={() => setCollapsed((isCollapsed) => !isCollapsed)}
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-primary-gray transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-primary-purple lg:hidden"
          aria-controls="site-navigation"
          aria-expanded={collapsed}
        >
          <span className="sr-only">Toggle main menu</span>
          <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 17 14" fill="none">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
        <div id="site-navigation" className={`w-full ${collapsed ? 'block' : 'hidden'} lg:order-1 lg:block lg:w-auto`}>
          <ul className="mt-4 flex flex-col gap-1 rounded-lg border border-white/10 bg-[#20232a] p-3 font-medium lg:mt-0 lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0">
            {Links.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.url}
                  target={item.target}
                  rel={item.target === '_blank' ? 'noreferrer' : undefined}
                  onClick={() => setCollapsed(false)}
                  className="block rounded px-3 py-2 transition hover:bg-white/5 hover:text-primary-purple lg:px-0 lg:py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Nav>
  );
};

export default Header;
