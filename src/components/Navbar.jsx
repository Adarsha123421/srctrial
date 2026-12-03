import React, { useEffect, useState } from 'react';
import { HOTEL_INFO } from '../data/hotelData';

const NAV_LINKS = [
  { label: 'Rooms', path: '/rooms' },
  { label: 'Dining', path: '/dining' },
  { label: 'The House', path: '/house' },
  { label: 'Location', path: '/location' }
];

export default function Navbar({ currentPath, onNavigate, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isHome = currentPath === '/';
  const useSolidHeader = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          useSolidHeader
            ? 'border-b border-hairline bg-linen text-espresso'
            : 'bg-transparent text-linen'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-baseline gap-3"
          >
            <span className="font-serif text-2xl font-medium tracking-tight">
              {HOTEL_INFO.name}
            </span>
            <span
              className={`hidden text-[11px] uppercase tracking-[0.18em] sm:inline ${
                useSolidHeader ? 'text-muted' : 'text-linen/75'
              }`}
            >
              Baripada
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b pb-0.5 text-xs font-medium uppercase tracking-[0.14em] transition-opacity ${
                    active
                      ? 'border-terracotta opacity-100'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                useSolidHeader
                  ? 'bg-espresso text-linen hover:bg-terracotta'
                  : 'border border-linen/60 text-linen hover:bg-linen hover:text-espresso'
              }`}
            >
              Reserve
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            >
              <span className="h-[1.5px] w-5 bg-current" />
              <span className="h-[1.5px] w-5 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso p-8 text-linen md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="font-serif text-2xl"
            >
              {HOTEL_INFO.name}
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="text-3xl leading-none text-linen/80 hover:text-linen"
            >
              &times;
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="font-serif text-4xl font-normal text-linen/90 hover:text-linen"
            >
              Home
            </a>
            {NAV_LINKS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`font-serif text-4xl font-normal hover:text-linen ${
                  currentPath === item.path ? 'text-terracotta' : 'text-linen/90'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-terracotta py-4 text-xs font-medium uppercase tracking-[0.16em] text-linen"
          >
            Reserve Your Stay
          </button>
        </div>
      )}
    </>
  );
}
