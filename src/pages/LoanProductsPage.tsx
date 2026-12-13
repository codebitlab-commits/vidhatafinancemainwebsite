import { Link } from 'react-router-dom';
import {
  Home,
  Building,
  Briefcase,
  Landmark,
  Wallet,
  ArrowLeftRight,
  TrendingUp,
  Building2,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { loanProducts } from '../data/products';
import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';
import { useReveal } from '../hooks/useReveal';

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building,
  Briefcase,
  Landmark,
  Wallet,
  ArrowLeftRight,
  TrendingUp,
  Building2,
};

export default function LoanProductsPage() {
  const ref = useReveal();

  return (
    <>
      <SEO
        title="Loan Products | Home, Mortgage, Business & Personal Loans – Vidhata Finance"
        description="Explore Vidhata Finance's eight loan categories: home loan, loan against property, business loan, mortgage loan, personal loan, balance transfer, top-up loan and commercial property loan."
        path="/loan-products"
      />

      <PageHero
        title="Our Loan Products"
        subtitle="Eight loan categories, one guided experience. Explore each product in detail and enquire for personalised assistance."
        breadcrumb="Loan Products"
        image="https://images.pexels.com/photos/13729358/pexels-photo-13729358.png?auto=compress&cs=tinysrgb&w=1600"
      />

      <section ref={ref} className="bg-cloud py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Choose the Right Financing Path"
            description="Every loan type has its own purpose, eligibility norms and documentation. Click through to understand each product — or enquire directly and let us guide you."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loanProducts.map((product, index) => {
              const Icon = iconMap[product.icon] ?? Home;
              return (
                <div
                  key={product.slug}
                  className="reveal group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-1.5 hover:shadow-soft"
                  style={{ transitionDelay: `${(index % 4) * 60}ms` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy-800">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {product.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      to={`/loans/${product.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-navy-800 px-4 py-2 text-sm font-medium text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
                    >
                      Learn More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/contact?product=${encodeURIComponent(product.name)}`}
                      className="rounded-full bg-gold-500 px-4 py-2 text-center text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-400"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
