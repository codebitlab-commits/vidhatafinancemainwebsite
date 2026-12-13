import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Twitter, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, whatsappUrl } from '../../config/site';
import { loanProducts } from '../../data/products';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Loan Products', to: '/loan-products' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Banking Partners', to: '/banking-partners' },
  { label: 'EMI Calculator', to: '/emi-calculator' },
  { label: 'Contact Us', to: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

const socialLinks = [
  { icon: Facebook, href: SITE_CONFIG.social.facebook, label: 'Facebook' },
  { icon: Instagram, href: SITE_CONFIG.social.instagram, label: 'Instagram' },
  { icon: Linkedin, href: SITE_CONFIG.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: SITE_CONFIG.social.twitter, label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-12 w-12" />
              <span className="text-xl font-bold text-white">
                VIDHATA <span className="text-gold-400">FINANCE</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Vidhata Finance is a loan assistance and consultancy firm helping individuals
              and businesses explore suitable financing options across a network of banks
              and NBFCs — with professional guidance, documentation support and transparent
              communication at every step.
            </p>
            <p className="mt-4 text-sm font-medium tracking-wide text-gold-400">
              Guiding Today, Securing Tomorrows
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-slate-300 transition-all hover:bg-gold-500 hover:text-navy-900"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm transition-colors hover:text-gold-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Loan Products</h3>
            <ul className="mt-5 space-y-3">
              {loanProducts.map((p) => (
                <li key={p.slug}>
                  <Link to={`/loans/${p.slug}`} className="text-sm transition-colors hover:text-gold-400">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact Us</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li>
                <a href={`tel:${SITE_CONFIG.contact.phoneRaw}`} className="flex gap-3 transition-colors hover:text-gold-400">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex gap-3 transition-colors hover:text-gold-400">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl('Hello Vidhata Finance, I would like to enquire about a loan.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 transition-colors hover:text-gold-400"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  WhatsApp Us
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {SITE_CONFIG.contact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-navy-800 pt-8">
          <p className="text-center text-xs leading-relaxed text-slate-500">
            Vidhata Finance is a loan facilitation service (DSA). All loans are at the sole
            discretion of the respective bank or financial institution. We do not guarantee
            approval, and interest rates and fees are subject to each lender’s current terms.
          </p>
          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Vidhata Finance. All rights reserved.
            </p>
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link key={link.to} to={link.to} className="text-xs text-slate-400 transition-colors hover:text-gold-400">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
