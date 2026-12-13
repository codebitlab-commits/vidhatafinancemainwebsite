import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, FileText, UserCheck, HelpCircle, ArrowRight, ClipboardList, ShieldCheck } from 'lucide-react';
import { getProduct, loanProducts } from '../data/products';
import SEO from '../components/SEO';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';
import FAQAccordion from '../components/ui/FAQAccordion';

export default function LoanDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProduct(slug ?? '');

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-navy-800">Loan product not found</h1>
        <p className="mt-4 text-slate-600">Please explore our loan products from the list below.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {loanProducts.map((p) => (
            <Link key={p.slug} to={`/loans/${p.slug}`} className="rounded-full border border-navy-800 px-4 py-2 text-sm text-navy-800 hover:bg-navy-800 hover:text-white">
              {p.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const others = loanProducts.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <SEO title={`${product.name} Assistance | Vidhata Finance`} description={product.shortDescription} path={`/loans/${product.slug}`} />
      <section className="relative overflow-hidden bg-navy-900 py-24">
        <img src={product.heroImage} alt={`${product.name} assistance by Vidhata Finance`} className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{product.name}</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">{product.shortDescription}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="rounded-full bg-gold-500 px-8 py-3 text-center font-semibold text-navy-900 hover:bg-gold-400">Enquire Now</Link>
            <Link to="/emi-calculator" className="rounded-full border-2 border-white/40 px-8 py-3 text-center font-semibold text-white hover:border-gold-400 hover:text-gold-400">EMI Calculator</Link>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-14">
              <div>
                <SectionHeading align="left" eyebrow="Overview" title={`Understanding ${product.name}`} />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                  {product.intro.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="Highlights" title="Key Features" />
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-3 rounded-lg bg-cloud p-4 text-sm text-slate-700">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-500" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="Value" title="Potential Benefits" />
                <ul className="mt-6 space-y-3">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-500" /> {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="Eligibility" title="Who Can Apply?" />
                <div className="mt-6 flex items-start gap-4 rounded-2xl bg-navy-800 p-6 text-white">
                  <UserCheck className="h-8 w-8 shrink-0 text-gold-400" />
                  <ul className="space-y-2 text-sm text-slate-300">
                    {product.whoCanApply.map((w) => <li key={w} className="flex gap-2"><span className="text-gold-400">•</span>{w}</li>)}
                  </ul>
                </div>
                <h3 className="mt-8 flex items-center gap-2 text-lg font-semibold text-navy-800"><ShieldCheck className="h-5 w-5 text-gold-500" /> Basic Eligibility Information</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {product.eligibility.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="Paperwork" title="Required Documents" />
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {product.documents.map((d) => (
                    <div key={d} className="flex gap-3 rounded-lg border border-slate-200 p-4 text-sm text-slate-700">
                      <FileText className="h-5 w-5 shrink-0 text-gold-500" /> {d}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">Document requirements vary by lender and case. We share a precise checklist for your profile.</p>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="The Journey" title="How the Process Works" />
                <div className="mt-8 space-y-4">
                  {product.process.map((step, i) => (
                    <div key={step.title} className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-800 font-bold text-gold-400">{i + 1}</span>
                      <div>
                        <h3 className="font-semibold text-navy-800">{step.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading align="left" eyebrow="FAQ" title={`${product.name} – Frequently Asked Questions`} />
                <FAQAccordion items={product.faqs} className="mt-8" />
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl bg-navy-800 p-7 text-white">
                <ClipboardList className="h-8 w-8 text-gold-400" />
                <h3 className="mt-4 text-lg font-bold">Need {product.name} assistance?</h3>
                <p className="mt-2 text-sm text-slate-300">Share your requirement and our team will guide you through suitable options.</p>
                <Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-gold-400">
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="rounded-2xl border border-slate-200 p-7">
                <h3 className="text-base font-bold text-navy-800">Explore Other Products</h3>
                <ul className="mt-4 space-y-2">
                  {others.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/loans/${p.slug}`} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-cloud hover:text-gold-600">
                        {p.name} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/loan-products" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gold-600 hover:bg-cloud">
                      View All Products <ArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                </ul>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                Interest rates, processing fees and eligibility conditions are subject to the respective lender's current terms. Vidhata Finance does not guarantee loan approval.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
