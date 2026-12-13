import { Phone, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, whatsappUrl } from '../../config/site';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={whatsappUrl('Hello Vidhata Finance, I would like to enquire about a loan.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
        aria-label="Call Vidhata Finance"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 text-white shadow-lg transition-transform hover:scale-110"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={`mailto:${SITE_CONFIG.contact.email}`}
        aria-label="Email Vidhata Finance"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-lg transition-transform hover:scale-110"
      >
        <Mail className="h-5 w-5" />
      </a>
    </div>
  );
}
