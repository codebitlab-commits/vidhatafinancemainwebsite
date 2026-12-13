import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import Logo from './Logo';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Loan Products', to: '/loan-products' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Banking Partners', to: '/banking-partners' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur-md'
          : 'bg-white'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Vidhata Finance home" className="flex items-center gap-3">
          <Logo className="h-11 w-11" />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-wide text-navy-800">
              VIDHATA <span className="text-gold-500">FINANCE</span>
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.18em] text-slate-500 sm:block">
              GUIDING TODAY, SECURING TOMORROWS
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-gold-600'
                    : 'text-navy-800 hover:text-gold-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
            className="ml-2 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-navy-800 transition-colors hover:text-gold-600"
            aria-label={`Call ${SITE_CONFIG.name}`}
          >
            <Phone className="h-4 w-4 text-gold-500" />
            <span className="hidden xl:inline">{SITE_CONFIG.contact.phone}</span>
          </a>
          <Link
            to="/contact"
            className="ml-2 rounded-full bg-gold-500 px-6 py-2.5 text-sm font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 hover:shadow-lg hover:-translate-y-0.5"
          >
            Apply Now
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-navy-800 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-6 pt-2 lg:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-md px-3 py-3 text-base font-medium ${
                  isActive ? 'bg-cloud text-gold-600' : 'text-navy-800 hover:bg-cloud'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="mt-3 block rounded-full bg-gold-500 px-6 py-3 text-center text-base font-semibold text-navy-900 shadow-gold"
          >
            Apply Now
          </Link>
        </nav>
      )}
    </header>
  );
}
