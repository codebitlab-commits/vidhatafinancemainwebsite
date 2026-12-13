import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';
import FinalCTA from '../components/ui/FinalCTA';
import BankingPartners from '../components/ui/BankingPartners';

export default function BankingPartnersPage() {
  return (
    <>
      <SEO
        title="Banking Partners | Vidhata Finance – Banks & NBFC Network"
        description="Explore Vidhata Finance's network of banking and NBFC partners for home loans, business loans, mortgage loans and more. Verified partner logos are updated as they are finalised."
        path="/banking-partners"
      />

      <PageHero
        title="Our Banking Partners"
        subtitle="We coordinate with a network of banks and Non-Banking Financial Companies (NBFCs) to bring you a genuine choice of loan options."
        breadcrumb="Banking Partners"
        image="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <BankingPartners />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="reveal rounded-2xl border border-gold-200 bg-gold-50 p-8">
            <h2 className="text-xl font-bold text-navy-800">A Note on Partnerships</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              The partner grid on this page is intended to reflect Vidhata Finance’s
              verified lending partnerships. Placeholder entries are shown until verified
              partner logos and agreements are available for publication.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>We only publish partnerships after verification.</li>
              <li>Inclusion of a bank or NBFC does not imply a guarantee of loan approval.</li>
              <li>All sanctions, interest rates and fees are decided solely by the respective lending institution.</li>
            </ul>
          </div>
        </div>
      </section>

      <FinalCTA
        title="Not Sure Which Lender Suits You?"
        description="That is exactly what we help with. Share your requirement and we will walk you through options from our lending partner network."
      />
    </>
  );
}
