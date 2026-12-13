import SEO from '../SEO';
import PageHero from './PageHero';
import { SITE_CONFIG } from '../../config/site';

interface Section {
  heading: string;
  body: string[];
}

export interface LegalPageProps {
  title: string;
  intro: string;
  sections: Section[];
  seoPath: string;
  seoTitle: string;
  seoDescription: string;
  crumb: string;
}

export default function LegalPage({ title, intro, sections, seoPath, seoTitle, seoDescription, crumb }: LegalPageProps) {
  return (
    <>
      <SEO title={seoTitle} description={seoDescription} path={seoPath} />
      <PageHero title={title} breadcrumb={crumb} image="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600" />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-base leading-relaxed text-slate-600">{intro}</p>
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-xl font-bold text-navy-800">{section.heading}</h2>
                {section.body.map((p, i) => (
                  <p key={i} className="mt-3 text-sm leading-relaxed text-slate-600">{p}</p>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-12 rounded-xl bg-cloud p-5 text-xs leading-relaxed text-slate-500">
            For any questions regarding this page, please contact us at {SITE_CONFIG.contact.email} or call {SITE_CONFIG.contact.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
