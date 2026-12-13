import { Link } from 'react-router-dom';
import { Eye, Target, HeartHandshake, Compass, BadgeCheck, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';
import { whyChooseUs } from '../data/content';
import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';

const values = [
  {
    icon: HeartHandshake,
    title: 'Integrity',
    description: 'We communicate honestly about what is possible. No false promises, no hidden agendas.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Every eligibility norm, document and step is explained plainly before you commit.',
  },
  {
    icon: Compass,
    title: 'Customer First',
    description: 'Our advice is shaped around your interest, not any single lender’s target.',
  },
  {
    icon: BadgeCheck,
    title: 'Professionalism',
    description: 'Structured processes, careful documentation and respectful, timely communication.',
  },
];

const approachSteps = [
  {
    title: 'Listen and Understand',
    description: 'Every engagement starts with understanding your goal — a home, a business, education, or restructuring existing loans.',
  },
  {
    title: 'Educate and Explain',
    description: 'We explain loan categories, indicative eligibility and documentation in plain language so you can decide confidently.',
  },
  {
    title: 'Compare and Coordinate',
    description: 'We tap our network of banks and NBFCs, coordinate valuations and queries, and keep your application moving.',
  },
  {
    title: 'Support Till Decision',
    description: 'We remain your point of contact until the lending institution communicates its decision to you.',
  },
];

export default function AboutPage() {
  const ref = useReveal();

  return (
    <>
      <SEO
        title="About Us | Vidhata Finance – Loan Consultancy & DSA"
        description="Learn about Vidhata Finance — our story, vision, mission, values and customer-focused approach to loan assistance and lending partner coordination."
        path="/about"
      />

      <PageHero
        title="About Vidhata Finance"
        subtitle={SITE_CONFIG.tagline}
        breadcrumb="About Us"
        image="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <div ref={ref}>
        {/* Company Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="Who We Are"
                  title="Company Introduction"
                />
                <div className="reveal mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                  <p>
                    Vidhata Finance is a financial services and loan distribution firm
                    operating as a Direct Selling Agent (DSA). We assist individuals,
                    families, self-employed professionals and businesses in exploring
                    loan options and connecting with suitable banks and Non-Banking
                    Financial Companies (NBFCs).
                  </p>
                  <p>
                    Navigating loan products, eligibility norms and documentation can
                    feel overwhelming. Our role is to bring clarity — helping you
                    understand what may be possible for your profile, preparing your
                    application properly, and coordinating with lending institutions on
                    your behalf until a decision is communicated.
                  </p>
                  <p>
                    We are guided by a simple principle: honest advice, correct paperwork
                    and complete transparency. We do not guarantee approvals — we make
                    sure you approach the right lenders, in the right way, with the right
                    preparation.
                  </p>
                </div>
              </div>
              <div className="reveal">
                <img
                  src="https://images.pexels.com/photos/7415015/pexels-photo-7415015.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Family settling into their new home with guidance from Vidhata Finance"
                  className="rounded-2xl shadow-soft"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-cloud py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <SectionHeading
              eyebrow="How We Began"
              title="Our Story"
              description="Vidhata Finance was founded on a simple observation: borrowers were not short of loan offers — they were short of honest, patient guidance. Family and friends would often approach lenders directly, face rejections over avoidable documentation gaps, or accept terms they did not fully understand."
            />
            <p className="reveal mt-6 text-base leading-relaxed text-slate-600">
              We set out to bridge that gap. By building relationships across banks and
              NBFCs and understanding each lender’s approach, we help customers present
              their genuine requirements correctly the first time. From a first home to a
              growing enterprise, every case gets the same commitment — clear guidance,
              careful preparation and coordinated follow-through.
            </p>
            <p className="reveal mt-6 text-base leading-relaxed text-slate-600">
              Today, Vidhata Finance assists across eight loan categories — and continues
              to be driven by the belief that financial guidance is ultimately about
              people, not paperwork.
            </p>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="reveal rounded-2xl bg-navy-800 p-10 shadow-soft">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-navy-900">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-white">Our Vision</h2>
                <div className="mt-3 h-1 w-14 rounded-full bg-gold-500" />
                <p className="mt-6 text-base leading-relaxed text-slate-300">
                  “To become a trusted financial services partner by making loan
                  assistance more accessible, transparent and customer-focused.”
                </p>
              </div>
              <div className="reveal rounded-2xl border border-gold-200 bg-gold-50 p-10 shadow-card" style={{ transitionDelay: '100ms' }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-navy-800">Our Mission</h2>
                <div className="mt-3 h-1 w-14 rounded-full bg-gold-500" />
                <p className="mt-6 text-base leading-relaxed text-slate-700">
                  “To help individuals and businesses explore suitable financing
                  opportunities through professional guidance and lending partner
                  coordination.”
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-cloud py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="What Guides Us"
              title="Our Values"
              description="Four values that shape every recommendation we make and every conversation we have."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="reveal rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold-200">
                    <value.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy-800">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Method"
              title="Our Approach"
              description="A structured, people-first way of working that carries through every enquiry."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((step, index) => (
                <div key={step.title} className="reveal relative" style={{ transitionDelay: `${index * 80}ms` }}>
                  <span className="text-4xl font-bold text-gold-300" aria-hidden="true">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-navy-800">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Customers Choose Us */}
        <section className="bg-cloud py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Customer Trust"
              title="Why Customers Choose Us"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((item, index) => (
                <div
                  key={item.title}
                  className="reveal flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-card"
                  style={{ transitionDelay: `${(index % 3) * 70}ms` }}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-900">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-navy-800">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal mt-12 text-center">
              <Link
                to="/loan-products"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-base font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 hover:-translate-y-0.5"
              >
                Explore Loan Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <FinalCTA />
    </>
  );
}
