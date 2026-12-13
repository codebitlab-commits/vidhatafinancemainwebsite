import SectionHeading from './SectionHeading';
import { bankingPartners } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';

interface BankingPartnersProps {
  compact?: boolean;
}

export default function BankingPartners({ compact = false }: BankingPartnersProps) {
  const ref = useReveal();
  const partners = compact ? bankingPartners.slice(0, 8) : bankingPartners;

  return (
    <section ref={ref} className="bg-cloud py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Network"
          title="Our Banking Partners"
          description="We work with leading banks and NBFCs to bring you a choice of loan options. Shown below are illustrative partner placeholders — verified partner logos will replace them as they are finalised."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="reveal flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
              style={{ transitionDelay: `${(index % 4) * 60}ms` }}
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: partner.color }}
                aria-hidden="true"
              >
                {partner.initials}
              </div>
              <p className="mt-3 text-center text-sm font-medium text-navy-800">{partner.name}</p>
              <p className="text-[11px] text-slate-400">Banking Partner</p>
            </div>
          ))}
        </div>
        <p className="reveal mt-8 text-center text-xs text-slate-500">
          Partner logos are placeholders pending verified brand assets. Inclusion does not imply any guarantee of loan approval.
        </p>
      </div>
    </section>
  );
}
