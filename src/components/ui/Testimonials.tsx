import { Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useReveal } from '../../hooks/useReveal';

const placeholders = [
  {
    text: 'The team explained every option clearly and helped me organise my documents. The home loan process felt far less overwhelming with their guidance.',
    meta: 'Customer – Home Loan (Placeholder)',
  },
  {
    text: 'I needed a business loan quickly. They coordinated with multiple lenders and kept me informed at every stage until the sanction came through.',
    meta: 'Customer – Business Loan (Placeholder)',
  },
  {
    text: 'Transparent and patient. They never over-promised, and the balance transfer they facilitated genuinely reduced my monthly EMI.',
    meta: 'Customer – Balance Transfer (Placeholder)',
  },
];

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section ref={ref} className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Customers Say"
          description="The following are illustrative placeholders. Genuine customer reviews will be published here once collected and verified."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {placeholders.map((t, index) => (
            <figure
              key={index}
              className="reveal relative flex flex-col rounded-2xl border border-slate-200 bg-cloud p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <Quote className="h-8 w-8 text-gold-400" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-navy-800">{t.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="reveal mt-8 text-center text-xs text-slate-500">
          Placeholder content shown until verified customer testimonials are available.
        </p>
      </div>
    </section>
  );
}
