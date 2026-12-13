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
  BadgeCheck,
  ShieldCheck,
  Users,
  FileCheck2,
  type LucideIcon,
} from 'lucide-react';
import { loanProducts } from '../data/products';
import { whyChooseUs, processSteps } from '../data/content';
import SEO from '../components/SEO';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';
import BankingPartners from '../components/ui/BankingPartners';
import Testimonials from '../components/ui/Testimonials';
import FAQAccordion from '../components/ui/FAQAccordion';
import { faqs } from '../data/content';
import { SITE_CONFIG, whatsappUrl } from '../config/site';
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

const highlightItems = [
  { icon: Users, label: 'Customer-Focused Approach' },
  { icon: BadgeCheck, label: 'Professional Guidance' },
  { icon: Home, label: 'Multiple Loan Categories' },
  { icon: FileCheck2, label: 'Documentation Assistance' },
  { icon: ShieldCheck, label: 'Lending Partner Coordination' },
  { icon: ArrowRight, label: 'Transparent Communication' },
];

const heroStats = [
  { value: '8+', label: 'Loan Categories' },
  { value: '12+', label: 'Lending Partner Options' },
  { value: '5-Step', label: 'Guided Process' },
];

export default function HomePage() {
  const heroRef = useReveal();
  const aboutRef = useReveal();
  const productsRef = useReveal();
  const whyRef = useReveal();
  const stepsRef = useReveal();
  const faqRef = useReveal();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: SITE_CONFIG.name,
    slogan: SITE_CONFIG.tagline,
    description: 'Loan consultancy and DSA offering home loan, loan against property, business loan, mortgage and personal loan assistance in India.',
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.contact.phoneRaw,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.contact.address,
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SEO
        title="Vidhata Finance | Home Loan, Mortgage & Business Loan Assistance"
        description="Vidhata Finance is a trusted loan consultancy and DSA offering home loan, loan against property, business loan, mortgage and personal loan assistance with multiple banking partners in India."
        path="/"
        structuredData={structuredData}
      />

      {/* Section 2: Hero Banner */}
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src="https://images.pexels.com/photos/8730057/pexels-photo-8730057.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Happy Indian family celebrating outside their new home"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/50" />
        <div ref={heroRef} className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <span className="reveal inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400 ring-1 ring-gold-500/40">
              {SITE_CONFIG.tagline}
            </span>
            <h1 className="reveal mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[3.4rem]" style={{ transitionDelay: '80ms' }}>
              Financial Solutions That Move Your Dreams Forward.
            </h1>
            <p className="reveal mt-6 text-lg leading-relaxed text-slate-300" style={{ transitionDelay: '160ms' }}>
              From home ownership to business expansion, Vidhata Finance helps you explore
              suitable loan solutions with professional guidance and support.
            </p>
            <div className="reveal mt-9 flex flex-col gap-4 sm:flex-row" style={{ transitionDelay: '240ms' }}>
              <Link
                to="/loan-products"
                className="rounded-full bg-gold-500 px-8 py-3.5 text-center text-base font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 hover:-translate-y-0.5"
              >
                Explore Loan Solutions
              </Link>
              <a
                href={whatsappUrl('Hello Vidhata Finance, I would like to talk to your experts about a loan.')}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-white/40 px-8 py-3.5 text-center text-base font-semibold text-white transition-all hover:border-gold-400 hover:text-gold-400"
              >
                Talk to Our Experts
              </a>
            </div>
            <div className="reveal mt-14 flex flex-wrap gap-10" style={{ transitionDelay: '320ms' }}>
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-gold-400">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: About Vidhata Finance */}
      <section ref={aboutRef} className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="reveal relative">
              <img
                src="https://images.pexels.com/photos/7642037/pexels-photo-7642037.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Family celebrating the purchase of their new home with Vidhata Finance guidance"
                className="rounded-2xl shadow-soft"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-navy-800 px-7 py-5 shadow-soft sm:block lg:-right-6">
                <p className="text-3xl font-bold text-gold-400">100%</p>
                <p className="text-sm text-slate-300">Commitment to Guidance</p>
              </div>
            </div>
            <div>
              <SectionHeading
                align="left"
                eyebrow="About Vidhata Finance"
                title="Your Trusted Partner in Financial Guidance"
              />
              <div className="reveal mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Vidhata Finance is a loan assistance and consultancy firm that helps
                  customers explore loan options and connect with suitable banks and
                  financial institutions. As a Direct Selling Agent (DSA), we simplify
                  what is often a complex process — so you can focus on the goal behind
                  the loan.
                </p>
                <p>
                  Whether you are buying your first home, expanding a business or
                  restructuring existing borrowings, our team provides structured
                  guidance at every stage: understanding your requirement, explaining
                  available options, preparing documentation and coordinating with
                  lending partners until a decision reaches you.
                </p>
              </div>
              <div className="reveal mt-8 grid gap-4 sm:grid-cols-2">
                {highlightItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-lg bg-cloud px-4 py-3">
                    <item.icon className="h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                    <span className="text-sm font-medium text-navy-800">{item.label}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="reveal mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-navy-700 hover:-translate-y-0.5"
              >
                Read More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Loan Products */}
      <section ref={productsRef} className="bg-cloud py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Loan Products"
            description="Eight loan categories, one guided experience. Explore each product in detail and enquire with our team for personalised assistance."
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
                      className="rounded-full border border-navy-800 px-4 py-2 text-center text-sm font-medium text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
                    >
                      Learn More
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

      {/* Section 5: Why Choose Vidhata Finance? */}
      <section ref={whyRef} className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Us"
            title="Why Choose Vidhata Finance?"
            description="Six commitments that shape every customer interaction, from the first conversation to the final decision."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((benefit, index) => {
              const Icon = iconMap[benefit.icon] ?? BadgeCheck;
              return (
                <div
                  key={benefit.title}
                  className="reveal relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                  style={{ transitionDelay: `${(index % 3) * 80}ms` }}
                >
                  <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-cloud" aria-hidden="true" />
                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-200">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-navy-800">{benefit.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: How It Works */}
      <section ref={stepsRef} className="relative overflow-hidden bg-navy-800 py-20 sm:py-24">
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #E5AD19 0%, transparent 40%)' }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="The Process"
            title="How It Works"
            description="A simple, guided five-step journey from your first enquiry to application assistance."
          />
          <div className="mt-14">
            {/* Horizontal timeline on desktop */}
            <div className="relative hidden lg:block">
              <div className="absolute left-0 right-0 top-7 h-0.5 bg-navy-600" aria-hidden="true" />
              <div className="grid grid-cols-5 gap-6">
                {processSteps.map((step, index) => (
                  <div key={index} className="reveal relative text-center" style={{ transitionDelay: `${index * 100}ms` }}>
                    <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-lg font-bold text-navy-900 ring-4 ring-navy-800">
                      {index + 1}
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical timeline on mobile */}
            <div className="relative lg:hidden">
              <div className="absolute bottom-4 left-[27px] top-4 w-0.5 bg-navy-600" aria-hidden="true" />
              <div className="space-y-8">
                {processSteps.map((step, index) => (
                  <div key={index} className="reveal relative flex gap-5" style={{ transitionDelay: `${index * 80}ms` }}>
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-500 text-lg font-bold text-navy-900 ring-4 ring-navy-800">
                      {index + 1}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-base font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Our Banking Partners */}
      <BankingPartners compact />

      {/* Section 8: Customer Testimonials */}
      <Testimonials />

      {/* Section 9: FAQ */}
      <section ref={faqRef} className="bg-cloud py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Clear answers to the questions customers ask us most often."
          />
          <FAQAccordion items={faqs} className="mt-12" />
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <FinalCTA />
    </>
  );
}
