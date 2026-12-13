import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumb: string;
  children?: React.ReactNode;
}

export default function PageHero({ title, subtitle, image, breadcrumb, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 sm:py-28">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-slate-300">
          <Link to="/" className="transition-colors hover:text-gold-400">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold-400">{breadcrumb}</span>
        </nav>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500"
        aria-hidden="true"
      />
    </section>
  );
}
