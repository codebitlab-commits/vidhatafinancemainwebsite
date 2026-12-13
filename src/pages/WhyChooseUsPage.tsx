import { Link } from 'react-router-dom';
import {
  UserCheck,
  Handshake,
  FileCheck2,
  HeartHandshake,
  Route,
  MessagesSquare,
  ArrowRight,
  BadgeCheck,
  type LucideIcon,
} from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';
import { whyChooseUs, processSteps } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const iconMap: Record<string, LucideIcon> = {
  UserCheck,
  Handshake,
  FileCheck2,
  HeartHandshake,
  Route,
  MessagesSquare,
};

export default function WhyChooseUsPage() {
  const ref = useReveal();

  return (
    <>
      <SEO
        title="Why Choose Us | Vidhata Finance – Transparent Loan Guidance"
        description="Discover why customers choose Vidhata Finance: personalized loan guidance, multiple lending partner options, documentation support and transparent communication at every step."
        path="/why-choose-us"
      />

      <PageHero
        title="Why Choose Vidhata Finance?"
        subtitle="Six commitments that shape every customer interaction — from the first conversation to the final decision."
        breadcrumb="Why Choose Us"
        image="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <div ref={ref}>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Promise"
              title="Guidance You Can Rely On"
              description="Choosing a loan consultant is choosing a partner for one of the biggest financial decisions of your life. Here is what working with Vidhata Finance looks like."
            />
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((benefit, index) => {
                const Icon = iconMap[benefit.icon] ?? BadgeCheck;
                return (
                  <div
                    key={benefit.title}
                    className="reveal group relative overflow-hidden rounded-2xl border border-slate-100 bg-cloud p-8 transition-all hover:-translate-y-1 hover:shadow-soft"
                    style={{ transitionDelay: `${(index % 3) * 80}ms` }}
                  >
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[3rem] bg-white" aria-hidden="true" />
                    <div className="relative">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-navy-800">{benefit.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-cloud py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="The Process"
              title="What Working With Us Looks Like"
              description="Five clear steps, one dedicated point of contact, complete transparency throughout."
            />
            <div className="mt-14 space-y-6">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="reveal flex items-start gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-card"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-800 text-lg font-bold text-gold-400">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy-800">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal mt-12 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-base font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 hover:-translate-y-0.5"
              >
                Start Your Enquiry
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
