import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE_CONFIG, whatsappUrl } from '../../config/site';
import { useReveal } from '../../hooks/useReveal';

interface FinalCTAProps {
  title?: string;
  description?: string;
}

export default function FinalCTA({
  title = "Let's Find the Right Financial Solution for You.",
  description = 'Have a financial requirement? Connect with Vidhata Finance and let our team guide you through suitable loan options.',
}: FinalCTAProps) {
  const ref = useReveal();

  return (
    <section ref={ref} className="relative overflow-hidden bg-navy-800 py-20">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 30%, #E5AD19 0%, transparent 45%), radial-gradient(circle at 85% 70%, #E5AD19 0%, transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="reveal">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{description}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="w-full rounded-full bg-gold-500 px-8 py-3.5 text-base font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 hover:-translate-y-0.5 sm:w-auto"
            >
              Contact Us
            </Link>
            <a
              href={whatsappUrl('Hello Vidhata Finance, I would like to discuss a loan requirement.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border-2 border-white/40 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-gold-400 hover:text-gold-400 sm:w-auto"
            >
              WhatsApp Us
            </a>
          </div>
          <p className="mt-8 text-sm text-slate-400">
            Prefer to talk? Call us at{' '}
            <a href={`tel:${SITE_CONFIG.contact.phoneRaw}`} className="font-semibold text-gold-400 hover:underline">
              {SITE_CONFIG.contact.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
